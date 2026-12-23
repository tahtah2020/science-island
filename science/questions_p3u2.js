/* Prep 3 Science (Languages) · Unit 2: Electricity and Magnetism
   From the ministry's English book "Discover and Learn" 2026/2027, first term (pages 34-63): activities, "Based on the above, we conclude that",
   "Check Your Understanding", Life, Technological and Mathematical Applications, and the assessments of the three lessons.
   Lessons: 1 Electric Current (pp. 35-45) · 2 Electric Circuits (pp. 46-53) · 3 Electric and Magnetic Forces (pp. 54-63)
   Ideas: D = lesson 1, E = lesson 2, F = lesson 3. Same ids, phrasings and answer order as questions_p3u2_ar.js; the wording follows the English book.
   Hard questions only in the Boss ideas (D13, E12, F12). D14 and F13 are bonus (Enrichment Information p. 38, Technological Application (Enrichment) p. 58).
   Different from the Arabic file, because the English book is different:
   - E12.3 (p. 53 question 1(5)): 2000 W for 3 hours, then the time for 1000 W (6 hours). The Arabic file asks it the other way round (1.5 hours).
   - F11 (p. 62): alternating current is transmitted "with relatively low energy losses"; the Arabic file says "with almost no loss".
   - D14 (p. 38): the direction was agreed "before electrons were discovered".
   Review notes (answers worked out from the book's text, not printed word for word):
   - Answers of the assessments pp. 45, 53, 63 and "Check Your Understanding" p. 48: worked out from the rules of the lesson itself (order of the resistances from p. 43,
     1.5 volts from p. 41, 5 ohms, 18 ohms, 6 hours and the kettle 8.14 pounds from pp. 48-51).
   - Highest ammeter reading (p. 53 question 5): cells in series (p. 41) and resistors in parallel (p. 49).
   - Reversing the motor (p. 60) and the wire (p. 63 question 6): reverse the current or the poles of the magnet; the book asks for it and prints no answer.
   Not asked: drawing circuit diagrams, the research activity (p. 56), the simulation websites, the table of powers (p. 52, "For reference only"),
   the dates of the scientists and the number of patents. The term review is not added before it is approved for all four units. */
(function () {
/* The right answer is always the first option (the page shuffles). mc normal, t = timed, z = Boss */
const mc = (level, q, options, hint) => ({ type: 'mc', mode: 'normal', level, q, options, answer: 0, hint });
const t = (seconds, q, options, hint) => ({ type: 'mc', mode: 'timed', seconds, level: 'easy', q, options, answer: 0, hint });
const tf = (q, ok, hint) => ({ type: 'tf', mode: 'timed', seconds: 14, level: 'easy', q, answer: ok ? 0 : 1, hint });
const fill = (level, q, options, hint) => ({ type: 'fill', mode: 'normal', level, q, options, answer: 0, hint });
const term = (q, answer, choices, hint) => ({ type: 'term', mode: 'normal', level: 'easy', q, answer, choices, hint });
const multi = (level, q, right, wrong, hint) => ({ type: 'multi', mode: 'normal', level, q: q + ' Choose ALL the correct answers.', options: right.concat(wrong), answer: right.map((_, i) => i), hint });
const table = (level, q, cols, rows, hint) => ({ type: 'table', mode: 'normal', level, q, cols, items: rows.map(r => r[0]), answer: rows.map(r => r[1]), hint });
const match = (level, q, pairs, hint) => ({ type: 'match', mode: 'normal', level, q, left: pairs.map(p => p[0]), right: pairs.map(p => p[1]), answer: pairs.map((_, i) => i), hint });
const order = (level, q, items, hint) => ({ type: 'order', mode: 'normal', level, q, items, answer: items.map((_, i) => i), hint });
const z = v => Object.assign(v, { mode: 'boss', level: 'hard' });
const F = (kind, v, label) => Object.assign(v, { fig: 'p3Fig', pic: { kind, label } });
const WIRES = 'Three wires that differ in length or thickness', GRAPH = 'A graph of current intensity against potential difference', SYM = 'A circuit symbol';

window.CHAPTER = { id: 'p3-lang-u2', title: 'Electricity and Magnetism', grade: 'Prep 3', track: 'Languages' };

window.IDEAS = [
  /* ---------- Lesson 1 · Electric Current (pages 35-45) ---------- */
  { id: 'D1', lesson: 1, concept: 'Free electrons and the electric current',
    explain: 'Metals contain an abundance of free electrons that move randomly. When metal wires form a closed circuit, the electric cell pushes these electrons in one direction. The flow of electric charges through a conducting material is called electric current.',
    variants: [
      term('The flow of electric charges through a conductor.', 'Electric current', ['Potential difference', 'Electric resistance', 'Electric power'], 'Think about what passes through the wire when the bulb lights up.'),
      t(15, 'How do free electrons move in a copper wire that is not connected to a circuit?', ['Randomly', 'In one direction', 'In a circular path', 'They never move'], 'There is no source to push them to one side.'),
      mc('easy', 'Why are metals such as copper and aluminum good conductors of electricity?', ['Their atoms tend to lose some electrons', 'Their atoms tend to gain some electrons', 'Their atoms do not contain any electrons', 'Their atoms flow along with the current'], 'Where do the free charges inside a metal come from?'),
      mc('easy', 'What happens to the free electrons in a wire when a circuit with an electric cell is closed?', ['They are pushed in one direction', 'They stop moving completely', 'They leave the wire into the air', 'They keep on moving randomly'], 'The electric cell is a source that drives the charges.'),
      tf('Metals contain a large number of free electrons.', true, 'Remember why metals conduct electricity well.')
    ] },
  { id: 'D2', lesson: 1, concept: 'What is required for an electric current to flow',
    explain: 'For electric current to flow, we need an electric source to drive the charges and a closed circuit so that they flow through a closed path. The source is like the bicycle pedal, the wires are like the chain, and the light bulb is like the rear gear.',
    variants: [
      multi('easy', 'What is required for an electric current to flow through a circuit?', ['An electric source', 'A closed path'], ['An ammeter', 'An open switch'], 'One condition is about the push, the other is about the road.'),
      t(14, 'What happens to the light bulb of a circuit when the switch is opened?', ['It goes out', 'It shines brighter', 'It stays the same'], 'Is the path still complete?'),
      mc('easy', 'What is the main role of the electric source in an electric circuit?', ['Causing electric charges to flow', 'Producing electric charges', 'Opposing the movement of charges', 'Completing the path of charges'], 'The charges are already in the wires. What do they need in order to move?'),
      match('medium', 'Match each part of the bicycle with what it resembles in the electric circuit.', [['Pedal', 'Electric cell'], ['Chain', 'Wires'], ['Rear gear', 'Light bulb']], 'The pedal is the source of motion and the chain is its path.'),
      tf('The function of the switch in a circuit is to drive the electric charges.', false, 'The switch opens or closes the path.')
    ] },
  { id: 'D3', lesson: 1, concept: 'Electric current intensity and its equation',
    explain: 'Electric current intensity is the quantity of electric charge that passes through a cross-section of a conductor per second: I = Q / t. Its unit is the ampere (A), which is equivalent to coulomb per second (C/s).',
    variants: [
      term('The quantity of electric charge that passes through a cross-section of a conductor per second.', 'Current intensity', ['Potential difference', 'Electric resistance', 'Electric power'], 'It is like the number of cars that cross the line per unit time.'),
      t(14, 'What is the unit of measuring the electric current intensity?', ['Ampere', 'Volt', 'Ohm', 'Watt'], 'It is equivalent to coulomb per second.'),
      mc('easy', 'Which equation gives the electric current intensity?', ['I = Q / t', 'I = Q × t', 'I = t / Q', 'I = W / Q'], 'Divide the quantity of charge by the time it takes to pass.'),
      mc('medium', 'A charge of 20 coulombs passes through a cross-section of a conductor in 5 seconds. What is the current intensity?', ['4 amperes', '100 amperes', '0.25 ampere', '15 amperes'], 'Start with the equation I = Q / t.'),
      mc('medium', 'What is meant by: the electric current intensity through a wire is 2 amperes?', ['A charge of 2 coulombs passes through its cross-section every second', 'Work of 2 joules is done to move a charge of 1 coulomb through it', 'A charge of 1 coulomb passes through its cross-section every 2 seconds', 'The wire consumes 2 joules of electric energy every second'], 'Go back to the definition: a charge, a cross-section and one second.'),
      mc('medium', 'The current intensity in a wire is 3 amperes. What charge passes through its cross-section in 10 seconds?', ['30 coulombs', '3.3 coulombs', '13 coulombs', '0.3 coulomb'], 'In each second, 3 coulombs pass.')
    ] },
  { id: 'D4', lesson: 1, concept: 'Potential difference makes the current flow, and its direction',
    explain: 'Water flows from the container with the higher level to the one with the lower level. In a similar way, electric charges flow from a point of higher electric potential to a point of lower electric potential. By convention, the current flows from the positive pole of the source to its negative pole. No current flows between two points if there is no potential difference between them.',
    variants: [
      mc('easy', 'By convention, in which direction does the electric current flow through a circuit?', ['From the positive pole to the negative pole', 'From the negative pole to the positive pole', 'From the light bulb to both of the poles', 'It depends on the colour of the wires'], 'From the higher electric potential to the lower one.'),
      mc('medium', 'Two containers of water are joined by a tube with an open valve. When does the flow of water between them stop?', ['When the two water levels are equal', 'When both containers are full', 'When the first container is empty', 'The flow of water never stops'], 'Water flows because of a difference in pressure. When does that difference disappear?'),
      tf('An electric current flows between two points that have the same electric potential.', false, 'Compare with two containers that have the same water level.'),
      fill('easy', 'Electric charges flow through a conductor from the point of ___ electric potential to the other point.', ['higher', 'lower', 'zero'], 'It is like the water that flows between two containers.'),
      mc('medium', 'Cause: there is a potential difference between the terminals of a conductor. What is the effect?', ['A current passes through the conductor', 'The charges in the conductor stop', 'The conductor becomes an insulator', 'The conductor becomes shorter'], 'What happens to water when there is a difference in pressure?')
    ] },
  { id: 'D5', lesson: 1, concept: 'Electric potential difference and its equation',
    explain: 'The electric potential difference between two points (voltage) is the work done to move one coulomb of electric charge between them: V = W / Q. Its unit is the volt (V), which is equivalent to joule per coulomb (J/C).',
    variants: [
      term('The work done to move a charge of one coulomb between two points.', 'Potential difference', ['Current intensity', 'Electric resistance', 'Electric power'], 'Its unit is equivalent to joule per coulomb.'),
      t(14, 'Which of the following units is equivalent to joule per coulomb?', ['Volt', 'Ampere', 'Ohm', 'Second'], 'It measures the work done to move one coulomb.'),
      mc('medium', 'Work of 12 joules is done to move a charge of 4 coulombs between two points. What is the potential difference between them?', ['3 volts', '48 volts', '0.33 volt', '8 volts'], 'Use the equation V = W / Q.'),
      mc('medium', 'What is meant by: the potential difference across a conductor is 3 volts?', ['The work done to move 1 coulomb across it is 3 joules', 'The work done to move 3 coulombs across it is 1 joule', 'The charge that passes through it per second is 3 coulombs', 'The energy that it consumes per second is 3 joules'], 'Start with the definition: work for each coulomb.'),
      mc('easy', 'Which equation gives the potential difference between two points?', ['V = W / Q', 'V = W × Q', 'V = Q / W', 'V = Q / t'], 'Work divided by the quantity of charge.')
    ] },
  { id: 'D6', lesson: 1, concept: 'Ammeter, voltmeter and ohmmeter',
    explain: 'The ammeter measures the electric current intensity and is connected in series. The voltmeter measures the potential difference and is connected in parallel. The ohmmeter measures the resistance, and the resistor is connected between its terminals.',
    variants: [
      match('easy', 'Match each device with what it measures.', [['Ammeter', 'Current intensity'], ['Voltmeter', 'Potential difference'], ['Ohmmeter', 'Resistance']], 'Link the name of the device to the name of the unit.'),
      t(14, 'How is the ammeter connected in a circuit?', ['In series', 'In parallel', 'Outside the circuit'], 'The same current must pass through it.'),
      t(14, 'How is the voltmeter connected to measure the potential difference between two points?', ['In parallel', 'In series', 'In place of the switch'], 'Its two ends touch the two points from outside.'),
      F('circV', mc('medium', 'What physical quantity does device (X) measure in this circuit?', ['Potential difference across the light bulb', 'Electric current intensity in the light bulb', 'Electric resistance of the light bulb', 'Electric power of the light bulb'], 'Trace the path with your finger: is device (X) inside it, or beside it?'), 'A circuit with a cell, a switch and a light bulb; device X touches the two ends of the bulb'),
      F('circA', mc('medium', 'What physical quantity does device (X) measure in this circuit?', ['Electric current intensity in the circuit', 'Potential difference across the light bulb', 'Electric resistance of the light bulb', 'Electromotive force of the battery'], 'Trace the path with your finger: is device (X) inside it, or beside it?'), 'A circuit with a cell, a switch, a light bulb and device X in one path'),
      table('medium', 'Classify each statement by the device.', ['Ammeter', 'Voltmeter'], [['Connected in series', 0], ['Connected in parallel', 1], ['Its scale is in amperes', 0], ['Its scale is in volts', 1]], 'Start with the units, they are the easiest.')
    ] },
  { id: 'D7', lesson: 1, concept: 'Electric sources: direct current and alternating current',
    explain: 'A direct-voltage source, such as an electric cell or a battery, supplies a direct current that has constant intensity and flows in one direction. An alternating-voltage source, such as an alternating-current generator, supplies an alternating current whose value and direction change with time.',
    variants: [
      term('A current that has constant intensity and flows in one direction.', 'Direct current', ['Alternating current', 'Variable current', 'Random current'], 'We get it from a battery.'),
      term('A current whose value and direction change with time.', 'Alternating current', ['Direct current', 'Constant current', 'Random current'], 'We do not get it from a battery.'),
      t(14, 'Which source supplies a direct current?', ['Electric cell', 'Alternating-current generator', 'Wall socket at home'], 'A small source with two fixed poles.'),
      table('easy', 'Classify each statement by the type of current.', ['Direct', 'Alternating'], [['Flows in one direction', 0], ['Its direction changes', 1], ['Its intensity is constant', 0], ['Its value changes', 1]], 'In one of the two currents, nothing changes.'),
      tf('A battery supplies a current whose direction changes with time.', false, 'Do the two poles of a battery ever swap?')
    ] },
  { id: 'D8', lesson: 1, concept: 'Electromotive force',
    explain: 'The electromotive force (emf) of a source is the total work done by the source to move one coulomb of electric charge through the whole electric circuit. Its symbol is ε and it is measured in volts. The potential difference between the battery terminals is usually less than it, because part of it overcomes the internal resistance of the source. In this unit we neglect the internal resistance, so we consider them equal.',
    variants: [
      mc('easy', 'What do we call the total work done by a source to move one coulomb of charge through the whole circuit?', ['Electromotive force', 'Current intensity', 'Electric resistance', 'Electric power'], 'Its symbol is the Greek letter ε.'),
      t(14, 'What is the unit of measuring the electromotive force?', ['Volt', 'Newton', 'Ampere', 'Ohm'], 'It has the same unit as the potential difference.'),
      mc('medium', 'Why is the potential difference between the battery terminals usually less than its electromotive force?', ['The current meets resistance inside the source', 'The external wires produce electric charges', 'The voltmeter is connected in parallel', 'The current does not flow inside the source'], 'The current flows inside the battery too. What does it face there?'),
      mc('medium', 'What do we assume in this unit to make the calculations simple?', ['The internal resistance of the source is negligible', 'The electromotive force of the source is negligible', 'The current intensity in the circuit is negligible', 'The voltage across the light bulb is negligible'], 'With this assumption, V becomes equal to ε.'),
      tf('The electromotive force is a force measured in newtons.', false, 'Go back to its definition: is it a force, or work for each coulomb?')
    ] },
  { id: 'D9', lesson: 1, concept: 'Connecting electric cells in series and in parallel',
    explain: 'In series, the positive pole of the first cell is connected to the negative pole of the next cell, and the electromotive force of the battery equals the sum of the electromotive forces of the cells. In parallel, all positive poles are connected together and all negative poles are connected together, and the electromotive force of the battery equals that of a single cell (for identical cells).',
    variants: [
      F('cellsS', mc('easy', 'How are the cells in the figure connected?', ['In series', 'In parallel', 'Not connected'], 'Follow the path: how many ways can the current take?'), 'Three electric cells connected to a light bulb'),
      F('cellsP', mc('easy', 'How are the cells in the figure connected?', ['In parallel', 'In series', 'Not connected'], 'Look at the positive poles: are they joined together?'), 'Two electric cells connected to a light bulb'),
      mc('easy', 'Three identical cells, each with an electromotive force of 3 volts, are connected in series. What is the total electromotive force?', ['9 volts', '3 volts', '1 volt', '6 volts'], 'Add up the electromotive forces of the cells.'),
      mc('medium', 'Three identical cells, each with an electromotive force of 3 volts, are connected in parallel. What is the total electromotive force?', ['3 volts', '9 volts', '1 volt', '6 volts'], 'It is as if you were using one cell only.'),
      t(18, 'Two identical cells, 1.5 volts each, are connected in series. What is the total electromotive force?', ['3 volts', '1.5 volts', '0.75 volt'], 'Add the two cells together.'),
      mc('medium', 'A light bulb is lit by one cell. When does it become brighter?', ['When an identical cell is added in series', 'When an identical cell is added in parallel', 'When the switch of the circuit is opened', 'When the cell is taken out of the circuit'], 'Which connection increases the electromotive force?')
    ] },
  { id: 'D10', lesson: 1, concept: 'Applications of connecting cells: torch and power bank',
    explain: 'The electric cells in a torch are connected in series to obtain a large electromotive force. Some power banks contain several cells connected in parallel, allowing a phone to be charged several times without increasing the output voltage.',
    variants: [
      mc('easy', 'Why are the electric cells in a torch connected in series?', ['To obtain a large electromotive force', 'To obtain the electromotive force of one cell', 'To make the light of the bulb weaker', 'To reduce the number of cells used'], 'What does the bulb need in order to work?'),
      mc('medium', 'Why do some power banks contain a number of electric cells connected in parallel?', ['To charge the phone several times at the same voltage', 'To give a voltage that is greater than that of one cell', 'To convert the direct current into alternating current', 'To stop the electric current from reaching the phone'], 'A phone cannot take a large output voltage.'),
      t(14, 'What do we call a group of connected electric cells?', ['Battery', 'Rheostat', 'Generator', 'Ammeter'], 'There is one in an electric vehicle.'),
      tf('Cells are connected in series in devices that a single cell cannot power.', true, 'Which connection gives a larger electromotive force?')
    ] },
  { id: 'D11', lesson: 1, concept: 'Electric resistance, its types and the rheostat',
    explain: 'Electric resistance is the opposition encountered by electric charges as they move through conductors. Its unit is the ohm (Ω). A fixed resistor has a specific resistance, and a variable resistor such as the rheostat has a slider that changes the length of wire through which the current flows. The greater the length, the greater the resistance and the lower the current intensity.',
    variants: [
      term('The opposition encountered by electric charges as they move through conductors.', 'Electric resistance', ['Current intensity', 'Potential difference', 'Electric power'], 'It is measured in ohms.'),
      t(14, 'Which device is used to change the resistance and control the electric current in a circuit?', ['Rheostat', 'Ohmmeter', 'Voltmeter', 'Ammeter'], 'It has a slider that moves.'),
      mc('medium', 'We moved the slider of a rheostat, so the current flows through a greater length of wire. What happens to the current intensity?', ['It decreases', 'It increases', 'It stays constant', 'Its direction changes'], 'A greater length means more opposition.'),
      mc('easy', 'What changes inside a radio when its volume knob is turned?', ['The electric resistance', 'The direction of the current', 'The number of electric cells', 'The kind of metal in the wires'], 'The rotary knob works like a rheostat.'),
      order('medium', 'Arrange what happens when the volume knob of a radio is turned.', ['The electric resistance changes', 'The current intensity changes', 'The sound volume changes'], 'Start with the part that the knob moves directly.'),
      tf('The value of a fixed resistor can be changed with a slider.', false, 'Pay attention to the name of this type.')
    ] },
  { id: 'D12', lesson: 1, concept: 'Factors affecting the resistance of a conductor',
    explain: 'At a given temperature, the resistance of a wire increases when its length increases, when its cross-sectional area (thickness) decreases, and when it is made of a material of higher resistivity. The filament of an incandescent light bulb is a thin, long tungsten wire, so its resistance is much greater than that of the short, thick copper connecting wires. More heat is generated in it, and it glows.',
    variants: [
      multi('easy', 'Which of the following increases the electric resistance of a wire?', ['Increasing its length', 'Decreasing its thickness'], ['Increasing its cross-sectional area', 'Making it shorter'], 'Imagine the charges in a corridor: when is it harder to cross?'),
      t(14, 'What is the filament of an incandescent light bulb made of?', ['Tungsten', 'Copper', 'Aluminum', 'Graphite'], 'It is not the material of the connecting wires.'),
      mc('medium', 'Why does the filament of a light bulb glow while its copper connecting wires do not?', ['The resistance of the filament is much greater', 'The resistance of the filament is much smaller', 'No current flows through the copper wires', 'The filament is thicker than the copper wires'], 'Where is more heat generated when the same current flows?'),
      F('wires', mc('medium', 'The three wires are made of the same metal. Which wire has the greatest resistance?', ['R₃', 'R₁', 'R₂'], 'Compare the lengths first, then the thickness.'), WIRES),
      F('wires', mc('medium', 'The three wires are made of the same metal. Which wire has the smallest resistance?', ['R₂', 'R₁', 'R₃'], 'Look for the widest corridor for the charges.'), WIRES),
      tf('For a given current, the higher the resistance of a wire, the greater the amount of heat generated in it.', true, 'Think of the filament of a light bulb.')
    ] },
  { id: 'D15', lesson: 1, concept: 'Symbols of electric circuit components',
    explain: 'Engineers represent the components of a circuit using standard symbols: electric cell, electric battery, fixed resistor, variable resistor (rheostat), switch, light bulb, ammeter (A) and voltmeter (V).',
    variants: [
      F('symCell', mc('easy', 'Which component does this symbol represent?', ['Electric cell', 'Switch', 'Light bulb', 'Fixed resistor'], 'It has a positive side and a negative side.'), SYM),
      F('symLamp', t(15, 'Which component does this symbol represent?', ['Light bulb', 'Ammeter', 'Switch', 'Electric battery'], 'A component that glows when current flows.'), SYM),
      F('symRheo', mc('medium', 'Which component does this symbol represent?', ['Rheostat', 'Fixed resistor', 'Switch', 'Ammeter'], 'The arrow means that the value can change.'), SYM),
      F('symRes', t(15, 'Which component does this symbol represent?', ['Fixed resistor', 'Rheostat', 'Electric battery', 'Light bulb'], 'There is no arrow on the symbol.'), SYM),
      F('symSwitch', t(15, 'Which component does this symbol represent?', ['Switch (opened)', 'Fixed resistor', 'Electric cell', 'Voltmeter'], 'Is the path complete in the drawing?'), SYM),
      F('symBatt', mc('medium', 'Which component does this symbol represent?', ['Electric battery', 'One electric cell', 'Rheostat', 'Fixed resistor'], 'Count the pairs of short and long lines.'), SYM)
    ] },
  { id: 'D13', lesson: 1, boss: true, concept: 'Big challenge: calculating current and resistance',
    explain: 'Four cells in series give 6 volts, so each cell is 1.5 volts, which is also their electromotive force in parallel. Resistance increases with a greater length and a smaller cross-sectional area, so R₃ > R₁ > R₂.',
    variants: [
      z(mc('hard', 'Four identical electric cells are connected in series, giving a total electromotive force of 6 volts. What is their electromotive force if they are all connected in parallel?', ['1.5 volts', '6 volts', '4.5 volts', '3 volts'], 'First find the electromotive force of one cell.')),
      F('wires', z(mc('hard', 'The three wires are made of the same metal. What is the correct order of their resistances?', ['R₃ > R₁ > R₂', 'R₃ > R₂ > R₁', 'R₁ > R₂ > R₃', 'R₂ > R₃ > R₁'], 'Start with the longest wire, then compare the two wires of equal length.')), WIRES),
      z(mc('hard', 'A charge of 60 coulombs passes through a light bulb in one minute. What is the current intensity?', ['1 ampere', '60 amperes', '3600 amperes', '0.1 ampere'], 'Change the time into seconds first.')),
      z(mc('hard', 'A device needs 6 volts, and you have identical cells of 1.5 volts each. How do you power it?', ['4 cells in series', '4 cells in parallel', '6 cells in series', '2 cells in series'], 'Divide the voltage you need by that of one cell, then choose the connection that adds up.'))
    ] },
  { id: 'D14', lesson: 1, bonus: true, concept: 'Enrichment: the direction of electrons, and Edison',
    explain: 'Free electrons flow through the circuit from the negative pole of the source toward its positive pole, opposite to the conventional direction of the current. Thomas Edison developed a long-lasting incandescent light bulb.',
    variants: [
      mc('medium', 'In which direction do free electrons really flow through the electric circuit?', ['From the negative pole to the positive pole', 'From the positive pole to the negative pole', 'From the light bulb to both of the poles'], 'It is opposite to the conventional direction of the current.'),
      mc('easy', 'Which inventor developed a long-lasting incandescent light bulb?', ['Thomas Edison', 'Georg Ohm', 'Hans Oersted'], 'An American who also invented the phonograph.'),
      tf('The conventional direction of the current is the same as the direction in which electrons move.', false, 'Scientists agreed on this direction before electrons were discovered.')
    ] },

  /* ---------- Lesson 2 · Electric Circuits (pages 46-53) ---------- */
  { id: 'E1', lesson: 2, concept: 'The experiment to verify Ohm’s Law',
    explain: 'We first set the rheostat to its maximum value to obtain the lowest current intensity and protect the circuit components. Then we reduce it and record the voltmeter and ammeter readings. The independent variable is the potential difference, the dependent variable is the current intensity, and the constant factor is the resistance of the conductor (and its temperature).',
    variants: [
      mc('medium', 'Why do we set the rheostat to its maximum value at the start of the Ohm’s Law experiment?', ['To protect the components with the lowest current', 'To obtain the highest possible current intensity', 'To stop the current completely in the ammeter', 'To increase the electromotive force of the battery'], 'What does a large resistance do to the current intensity?'),
      mc('medium', 'What is the constant factor in the experiment to verify Ohm’s Law?', ['Resistance of the conductor', 'Current intensity through the conductor', 'Potential difference across the conductor', 'Charge passing through its cross-section'], 'What does not change when we move the slider of the rheostat?'),
      t(18, 'What is the dependent variable in the Ohm’s Law experiment?', ['Current intensity', 'Potential difference', 'Resistance of the conductor', 'Temperature'], 'It is what we read on the ammeter.'),
      mc('easy', 'Which device measures the potential difference across the fixed resistor in the Ohm’s Law experiment?', ['Voltmeter', 'Ammeter', 'Rheostat', 'Ohmmeter'], 'It is connected in parallel with the resistor.'),
      mc('medium', 'Why do we change the value of the rheostat several times in the experiment?', ['To get different readings of current and voltage', 'To change the value of the fixed resistor itself', 'To change the direct current into alternating', 'To keep the ammeter reading constant all the time'], 'We need more than one point to plot the relationship.')
    ] },
  { id: 'E2', lesson: 2, concept: 'Ohm’s Law in words',
    explain: 'Ohm’s Law: the intensity of electric current flowing through a conductor is directly proportional to the potential difference across its terminals, at constant temperature.',
    variants: [
      fill('easy', 'The current intensity through a conductor is ___ proportional to the potential difference across its terminals, at constant temperature.', ['directly', 'inversely', 'never'], 'When one of them increases, the other increases at the same rate.'),
      t(16, 'What must stay constant for Ohm’s Law to apply?', ['Temperature', 'Current intensity', 'Potential difference'], 'A factor that affects the resistance of the conductor.'),
      mc('medium', 'The potential difference across a metallic conductor is doubled at constant temperature. What happens to the current intensity?', ['It is doubled', 'It is halved', 'It stays the same', 'It becomes zero'], 'The two quantities are directly proportional.'),
      mc('medium', 'The potential difference across a metallic conductor is doubled at constant temperature. What happens to the resistance of the conductor?', ['It stays the same', 'It is doubled', 'It is halved', 'It becomes zero'], 'Did the length, the thickness or the material of the conductor change?'),
      t(14, 'After which scientist was the unit of electric resistance named?', ['Ohm', 'Oersted', 'Edison'], 'A German physicist.')
    ] },
  { id: 'E3', lesson: 2, concept: 'The mathematical relation of Ohm’s Law',
    explain: 'Ohm’s Law is expressed mathematically as V = I × R. From it we get I = V / R and R = V / I.',
    variants: [
      mc('easy', 'The resistance of a metallic wire is 2 ohms and the potential difference across it is 6 volts. What is the current intensity through it?', ['3 amperes', '12 amperes', '0.33 ampere', '4 amperes'], 'Divide the potential difference by the resistance.'),
      mc('easy', 'The potential difference across a resistor is 10 volts and a current of 2 amperes passes through it. What is its resistance?', ['5 ohms', '0.2 ohm', '8 ohms', '20 ohms'], 'Use the equation R = V / I.'),
      mc('medium', 'A current of 0.5 ampere flows through a resistor of 12 ohms. What is the potential difference across it?', ['6 volts', '24 volts', '12.5 volts', '0.04 volt'], 'Multiply the current intensity by the resistance.'),
      t(18, 'Which relation is correct?', ['V = I × R', 'V = I / R', 'I = V × R', 'R = I / V'], 'Remember the Ohm’s Law triangle: which letter is at the top?'),
      mc('medium', 'Two different resistors are connected, each on its own, to the same battery. Through which one does a larger current flow?', ['The one with the smaller resistance', 'The one with the greater resistance', 'The current is the same in both', 'No current flows in either of them'], 'The voltage is the same, so look at the denominator in I = V / R.')
    ] },
  { id: 'E4', lesson: 2, concept: 'Graphical representation of Ohm’s Law',
    explain: 'The graph of current intensity against potential difference is a straight line passing through the origin. The resistance is found from the graph: change in potential difference ÷ change in current intensity.',
    variants: [
      mc('easy', 'What does the graph of current intensity against potential difference look like for a fixed resistor?', ['A straight line through the origin', 'A curved line through the origin', 'A flat line along the voltage axis', 'A straight line falling to zero'], 'The two are directly proportional, and at zero volts there is no current.'),
      F('graph10', mc('medium', 'From the graph, what is the current intensity when the potential difference is 4 volts?', ['0.4 ampere', '0.5 ampere', '4 amperes', '0.2 ampere'], 'Go up from 4 on the horizontal axis to the line, then across to the vertical axis.'), GRAPH),
      F('graph10', mc('medium', 'From the graph, what is the value of the fixed resistance?', ['10 ohms', '0.1 ohm', '5 ohms', '2.5 ohms'], 'Choose a point on the line and divide its voltage by its current.'), GRAPH),
      F('graph5', mc('medium', 'From the graph, what is the value of the fixed resistance?', ['5 ohms', '0.2 ohm', '2 ohms', '10 ohms'], 'What is the current at 1 volt? Then divide.'), GRAPH),
      F('graph10', t(20, 'From the graph, what is the potential difference when the current intensity is 0.2 ampere?', ['2 volts', '5 volts', '0.2 volt'], 'Start from the vertical axis this time.'), GRAPH)
    ] },
  { id: 'E5', lesson: 2, concept: 'Resistors connected in series',
    explain: 'In series, resistors form a single continuous path for the current. The same current intensity flows through all of them, the potential difference is distributed equally across identical resistors, and the equivalent resistance is greater than that of one resistor.',
    variants: [
      F('resS', mc('easy', 'How are the resistors in the figure connected?', ['In series', 'In parallel', 'Not connected'], 'How many paths does the current have?'), 'Three resistors connected to a battery'),
      t(16, 'What is the current intensity like in resistors connected in series?', ['The same in all of them', 'Greater in the first one', 'Greater in the last one'], 'There is a single path with no branches.'),
      mc('medium', 'Three identical resistors are connected in series to a 12-volt battery. What is the potential difference across each resistor?', ['4 volts', '12 volts', '36 volts', '3 volts'], 'The voltage is distributed equally among them.'),
      mc('easy', 'What is the purpose of connecting resistors in series?', ['Obtaining a large equivalent resistance', 'Obtaining a small equivalent resistance', 'Increasing the current in the circuit', 'Reducing the number of resistors'], 'The current passes through all of them, one after another.'),
      tf('The equivalent resistance of resistors in series is less than the resistance of one resistor.', false, 'Each resistor adds more opposition to the path.')
    ] },
  { id: 'E6', lesson: 2, concept: 'Resistors connected in parallel',
    explain: 'In parallel, resistors form branching paths for the current. The current intensity is distributed equally among identical resistors, the potential difference across each resistor is equal, and the equivalent resistance is less than that of one resistor.',
    variants: [
      F('resP', mc('easy', 'How are the resistors in the figure connected?', ['In parallel', 'In series', 'Not connected'], 'How many paths does the current have?'), 'Three resistors connected to a battery'),
      t(16, 'What is the potential difference like across resistors connected in parallel?', ['Equal across each of them', 'Greater across the first', 'Zero across the last'], 'Every resistor is joined to the same two ends of the source.'),
      mc('medium', 'A current of 6 amperes is distributed among three identical resistors in parallel. What is the current intensity in each one?', ['2 amperes', '6 amperes', '18 amperes', '3 amperes'], 'The current is shared equally among the paths.'),
      table('medium', 'Classify each property by the way the identical resistors are connected.', ['In series', 'In parallel'], [['A single continuous path', 0], ['Branching paths', 1], ['The same current in all resistors', 0], ['Each has the voltage of the source', 1]], 'Picture the two circuits and follow the path.'),
      tf('The equivalent resistance decreases when identical resistors are connected in parallel.', true, 'Many paths make it easier for the current to pass.')
    ] },
  { id: 'E7', lesson: 2, concept: 'Calculating the equivalent resistance',
    explain: 'Equivalent resistance is the single resistance that produces the same effect on a circuit as that of a group of interconnected resistors. For n identical resistors: in series R′ = n × R, and in parallel R′ = R / n.',
    variants: [
      term('The single resistance that produces the same effect on a circuit as that of a group of interconnected resistors.', 'Equivalent resistance', ['Fixed resistance', 'Variable resistance', 'Internal resistance'], 'One resistor that can replace the whole group.'),
      mc('easy', 'Three identical resistors, 6 ohms each, are connected in series. What is their equivalent resistance?', ['18 ohms', '2 ohms', '6 ohms', '9 ohms'], 'Multiply the resistance of one resistor by their number.'),
      mc('easy', 'Three identical resistors, 6 ohms each, are connected in parallel. What is their equivalent resistance?', ['2 ohms', '18 ohms', '6 ohms', '3 ohms'], 'Divide the resistance of one resistor by their number.'),
      t(20, 'Two identical resistors, 4 ohms each, are connected in parallel. What is their equivalent resistance?', ['2 ohms', '8 ohms', '4 ohms'], 'The result is less than one resistor.'),
      mc('medium', 'What is meant by: the equivalent resistance of a group of connected resistors is 1 ohm?', ['One resistor of 1 ohm has the same effect as the group', 'Each resistor in the group has a resistance of 1 ohm', 'The number of resistors in the group is only one', 'The group does not oppose the current at all'], 'Imagine that we replace all of them…')
    ] },
  { id: 'E8', lesson: 2, concept: 'Household appliances are connected in parallel',
    explain: 'Household appliances are connected in parallel so that each appliance can be operated independently. If any appliance is disconnected or damaged, the others continue operating, because each one has an independent path with the source.',
    variants: [
      mc('easy', 'Why are household appliances connected in parallel?', ['So that each one can operate independently', 'So that all of them go off together', 'So that the total resistance becomes larger', 'So that the voltage across each one is lower'], 'What if you want the fan on and the television off?'),
      F('lampsP', mc('medium', 'The middle light bulb in this circuit is damaged. What happens to the other two?', ['They stay lit', 'They both go out', 'Only one goes out', 'They get damaged too'], 'Does each bulb have its own path with the source?'), 'Three light bulbs in three branches; the middle one has a cross on it'),
      mc('medium', 'Three light bulbs are in series. One is damaged and the path is broken. What happens to the others?', ['The other two go out', 'The other two stay lit', 'The other two shine brighter', 'Only one of them goes out'], 'How many paths are there in this connection?'),
      tf('If the washing machine at home is disconnected, the refrigerator stops working.', false, 'Each appliance at home has an independent path.')
    ] },
  { id: 'E9', lesson: 2, concept: 'Electric power',
    explain: 'Electric power (P) is the rate at which an appliance consumes electric energy, that is, the amount of electric energy it consumes per second: P = E / t. It is measured in watts (W), and one watt is equivalent to one joule per second.',
    variants: [
      term('The rate at which an appliance consumes electric energy.', 'Electric power', ['Current intensity', 'Potential difference', 'Electric resistance'], 'It is written in watts on the box of a light bulb.'),
      t(14, 'What is the unit of measuring electric power?', ['Watt', 'Joule', 'Ampere', 'Volt'], 'It is equivalent to one joule per second.'),
      mc('medium', 'What is meant by: the electric power of a fan is 75 watts?', ['It consumes 75 joules of energy every second', 'It consumes 75 joules of energy every hour', 'It needs a potential difference of 75 volts', 'It carries an electric current of 75 amperes'], 'Go back to the definition of power: the rate of using energy.'),
      mc('medium', 'A light bulb consumes 600 joules in 60 seconds. What is its power?', ['10 watts', '36000 watts', '0.1 watt', '540 watts'], 'Divide the energy by the time.'),
      mc('easy', 'How much electric energy does a 9-watt light bulb consume when operated for one second?', ['9 joules', '1 joule', '90 joules', '540 joules'], 'Go back to the meaning of the watt.')
    ] },
  { id: 'E10', lesson: 2, concept: 'Electric energy, the kilowatt-hour and the cost of consumption',
    explain: 'Electric energy = power × time. In real life we use the kilowatt-hour (kW.h). To find the cost: change the power into kilowatts by dividing by 1000, multiply it by the number of operating hours, then multiply the result by the price per kilowatt-hour.',
    variants: [
      order('easy', 'Arrange the steps of calculating the cost of operating an appliance.', ['Change the power into kilowatts', 'Multiply by the number of hours', 'Multiply by the price per kilowatt-hour'], 'Start with the number of watts written on the appliance.'),
      t(18, 'The power of an electric iron is 2000 watts. What is it in kilowatts?', ['2 kW', '20 kW', '0.2 kW'], 'Divide by 1000.'),
      mc('easy', 'Why do we use the kilowatt-hour instead of the joule for energy consumption at home?', ['The joule is a very small unit of energy', 'The joule is a very large unit of energy', 'The joule is a unit for measuring power', 'The joule is a unit for measuring time'], 'Think: how many joules does a home consume in a day?'),
      mc('medium', 'An appliance of 1000 watts operated for 3 hours. How much energy did it consume?', ['3 kW.h', '3000 kW.h', '0.33 kW.h', '333 kW.h'], 'Change to kilowatts first, then multiply by the hours.'),
      mc('medium', 'An appliance consumed 10 kW.h, and the price per kilowatt-hour is 1.55 pounds. What is the cost?', ['15.5 pounds', '1.55 pounds', '155 pounds', '6.45 pounds'], 'Multiply the energy by the price.'),
      mc('easy', 'What is the effect of increasing the operating hours of an electrical appliance?', ['More energy is consumed and the cost rises', 'Less energy is consumed and the cost falls', 'The power written on the appliance rises', 'The price per kilowatt-hour falls'], 'Energy = power × time.')
    ] },
  { id: 'E11', lesson: 2, concept: 'Energy efficiency, LED bulbs and safety',
    explain: 'The energy efficiency label shows the monthly consumption and the efficiency level: (A) means the highest efficiency and the lowest consumption. LED bulbs consume less electric energy than Compact Fluorescent Light (CFL) bulbs for nearly the same light. Safety precautions: avoid overloading, check the insulation, keep your hands and the equipment dry, and disconnect the source before changing any part of the circuit.',
    variants: [
      t(16, 'Which letter on the energy efficiency label shows the highest efficiency?', ['A', 'C', 'E'], 'The order starts from the beginning of the alphabet.'),
      mc('easy', 'A 12-watt LED bulb and a 20-watt CFL bulb give approximately the same light intensity. Which one costs less to operate?', ['The LED bulb', 'The CFL bulb', 'They cost the same'], 'Compare the power: which one uses less energy every second?'),
      mc('medium', 'What is the danger of connecting several high-power appliances to a single socket?', ['The current increases and may cause a fire', 'The current decreases and the appliances stop', 'The alternating current becomes direct current', 'The resistance of each appliance increases'], 'This is called overloading.'),
      multi('easy', 'Which of the following are safety precautions when handling electricity?', ['Keeping hands and equipment dry', 'Disconnecting the source before replacing a component', 'Making sure that wires are insulated'], ['Touching bare wires'], 'Look for what prevents an electric shock.'),
      mc('easy', 'Why must your hands be dry before you close a circuit?', ['Tap water conducts electricity', 'Tap water insulates electricity', 'Water increases the appliance’s power', 'Water makes the light bulb go out'], 'What happens if the current passes through the body?'),
      mc('medium', 'What does a pacemaker do if the normal heartbeat becomes irregular?', ['It sends electrical pulses to the heart', 'It pumps the blood instead of the heart', 'It stops the heart muscle to let it rest', 'It increases the amount of blood in the body'], 'The device stimulates the muscle to contract regularly; it does not do its work.')
    ] },
  { id: 'E12', lesson: 2, boss: true, concept: 'Big challenge: circuits and energy consumption',
    explain: 'Three resistors in parallel with an equivalent resistance of 2 ohms: each one is 6 ohms, so in series they give 18 ohms. Three in series with 12 volts and 2 amperes: the equivalent is 6 ohms and each one is 2 ohms. Appliance (x) consumes 2 × 3 = 6 kW.h, so the 1 kW appliance (y) needs 6 hours. The kettle: 1.5 × 0.5 × 7 = 5.25 kW.h, which costs about 8.14 pounds.',
    variants: [
      z(mc('hard', 'Three identical resistors are connected in parallel, and their equivalent resistance is 2 ohms. What would their equivalent resistance be if connected in series?', ['18 ohms', '6 ohms', '3 ohms', '2 ohms'], 'First find the resistance of one resistor.')),
      z(mc('hard', 'Three identical resistors are connected in series to a 12-volt source, and a current of 2 amperes flows. What is the resistance of each resistor?', ['2 ohms', '6 ohms', '18 ohms', '4 ohms'], 'Find the equivalent resistance by Ohm’s Law, then divide by their number.')),
      z(mc('hard', 'Appliances (x) and (y) have power ratings of 2000 watts and 1000 watts. If (x) operates for 3 hours, how long must (y) operate to consume the same amount of energy?', ['6 hours', '3 hours', '1.5 hours', '1 hour'], 'The power of (y) is half that of (x), so what happens to the time?')),
      z(mc('hard', 'You have two identical resistors, two identical cells and an ammeter. When does the ammeter give the highest possible reading?', ['Cells in series and resistors in parallel', 'Cells in parallel and resistors in series', 'Cells in series and resistors in series', 'Cells in parallel and resistors in parallel'], 'We want the greatest voltage and the smallest resistance.')),
      z(mc('hard', 'A 1500-watt kettle is used for half an hour daily, and the price per kilowatt-hour is 1.55 pounds. What is its approximate weekly cost?', ['8.14 pounds', '1.16 pounds', '16.28 pounds', '34.9 pounds'], 'It operates for 3.5 hours in a week.'))
    ] },

  /* ---------- Lesson 3 · Electric and Magnetic Forces (pages 54-63) ---------- */
  { id: 'F1', lesson: 3, concept: 'Magnetic effect of electric current (Oersted’s experiment)',
    explain: 'Hans Oersted discovered that when an electric current passes through a wire, it produces a magnetic field around the wire, causing a compass needle to deflect from its original direction. This is known as the magnetic effect of electric current.',
    variants: [
      mc('easy', 'What does an electric current produce around a straight wire as it flows in it?', ['A magnetic field', 'Electric charges', 'Air currents', 'A potential difference'], 'Think about what moves the needle of a compass.'),
      t(14, 'Which scientist discovered the magnetic effect of electric current?', ['Oersted', 'Ohm', 'Edison'], 'He noticed a compass needle deflect near a wire.'),
      mc('medium', 'Why does a compass needle deflect when a current flows through a wire parallel to its axis?', ['The current produces a magnetic field around the wire', 'The wire gets hot and pushes the air toward the needle', 'Copper attracts the needle even without any current', 'The magnetic field of the Earth disappears'], 'The needle is a small magnet. What can affect it?'),
      mc('easy', 'What happens to the compass needle beside the wire after the circuit is opened?', ['It returns to its original direction', 'It deflects even more than before', 'It keeps spinning without stopping', 'It loses its magnetism for ever'], 'The current has stopped. What is left around the wire?'),
      tf('A compass needle is a small, freely moving magnet.', true, 'Why does it point toward the north?'),
      term('The region around a magnet where the effects of its magnetic force can be detected.', 'Magnetic field', ['Soft iron core', 'Alternating current', 'Torque'], 'It is represented by imaginary lines.')
    ] },
  { id: 'F2', lesson: 3, concept: 'Structure of the electromagnet and how it works',
    explain: 'An electromagnet consists of an insulated copper wire wound around a soft iron core. When a current flows through the coil, a magnetic field is produced that magnetizes the core. When the current stops, the electromagnet loses its magnetism and the paper clips fall off.',
    variants: [
      multi('easy', 'What does an electromagnet consist of?', ['A coil of insulated copper wire', 'A soft iron core'], ['A wooden core', 'Two graphite brushes'], 'Something wound, and something inside it that is magnetized.'),
      mc('easy', 'An electromagnet is attracting iron paper clips. What happens to them when the circuit is opened?', ['The clips fall off', 'More clips are attracted', 'The clips stay hanging', 'The clips move to the battery'], 'Does the core stay magnetized without a current?'),
      t(15, 'What is the core of an electromagnet made of?', ['Soft iron', 'Copper', 'Graphite', 'Tungsten'], 'A material that is easily magnetized and demagnetized.'),
      mc('medium', 'Why is soft iron used as the core of an electromagnet?', ['It is easily magnetized and demagnetized', 'It stays magnetized after the current stops', 'It is an insulator that blocks the current', 'It is lighter than all the other metals'], 'We want a magnet that we can switch on and off.'),
      order('medium', 'Arrange what happens when the circuit of an electromagnet is closed.', ['Current flows through the coil', 'A magnetic field is produced', 'The iron core is magnetized', 'The paper clips are attracted'], 'Start with what happens in the wire.')
    ] },
  { id: 'F3', lesson: 3, concept: 'Electromagnet (temporary) and permanent magnet',
    explain: 'An electromagnet is a temporary magnet: it can be switched on or off and its strength can be controlled, so it is used to move iron scrap from one place to another. A permanent magnet does not need a current. Both attract magnetic materials such as iron.',
    variants: [
      mc('easy', 'Why is an electromagnet described as a temporary magnet?', ['It loses its magnetism when the current stops', 'It gets damaged after it is used only once', 'It attracts pieces of iron only in the daytime', 'It works without any source of electricity'], 'What happens to it after the circuit is opened?'),
      mc('medium', 'Why are electromagnets used to move iron scrap from one place to another?', ['They attract it, then release it by cutting the current', 'They attract every kind of material, even the wood', 'They do not need to be connected to an electric source', 'Their magnetic strength cannot be controlled at all'], 'The worker needs to lift the scrap and also to put it down.'),
      table('medium', 'Classify each statement by the type of magnet.', ['Electromagnet', 'Permanent magnet'], [['Loses its magnetism when the current stops', 0], ['Works without a current', 1], ['Its strength is controlled by the current', 0], ['Keeps its magnetism', 1]], 'One of them depends on the current.'),
      mc('easy', 'What is one similarity between a permanent magnet and an electromagnet?', ['Both attract iron', 'Both need a battery', 'Both are temporary', 'Both attract copper'], 'What does any magnet do?'),
      tf('An electromagnet can attract nonmagnetic materials such as wood.', false, 'Which materials does any magnet attract?')
    ] },
  { id: 'F4', lesson: 3, concept: 'Factors affecting the strength of an electromagnet',
    explain: 'The strength of an electromagnet increases by increasing the number of turns in the coil, by increasing the current intensity through it, and by using a soft iron core. The number of paper clips it attracts is an indicator of its strength.',
    variants: [
      multi('easy', 'Which of the following increases the strength of an electromagnet?', ['Increasing the number of turns in the coil', 'Increasing the current intensity'], ['Reducing the number of turns', 'Opening the circuit'], 'What makes the magnetic field stronger?'),
      t(16, 'In the experiment, how do we know the strength of the electromagnet?', ['By the number of clips it attracts', 'By the colour of the wire used', 'By the height of the wooden stand'], 'Something that we can count.'),
      mc('medium', 'An electromagnet attracts 10 paper clips. We increase the resistance of the rheostat in its circuit. What do you expect?', ['It attracts fewer clips', 'It attracts more clips', 'It attracts the same number', 'It becomes a permanent magnet'], 'What does a greater resistance do to the current intensity?'),
      mc('medium', 'We want to test the effect of the number of turns on the strength of an electromagnet. What must we keep constant?', ['The current and the core material', 'The number of turns in the coil', 'The number of clips attracted', 'The strength of the magnet'], 'We change only one factor each time.'),
      mc('medium', 'In the experiment on the number of turns and the strength of an electromagnet, what is the dependent variable?', ['Strength of the electromagnet', 'Number of turns in the coil', 'Material of the core', 'Current intensity'], 'It is what we observe and measure at the end.')
    ] },
  { id: 'F5', lesson: 3, concept: 'Magnetic force acting on a current-carrying wire',
    explain: 'If a straight wire is placed perpendicular to a magnetic field and an electric current flows through it, the wire is affected by a magnetic force in a specific direction, which may cause it to move. When the current is reversed, the force is reversed.',
    variants: [
      mc('easy', 'A metal rod is free to move between the poles of a magnet. What happens when an electric current flows through it?', ['The rod moves', 'The rod melts', 'The rod stays still', 'The magnet loses its strength'], 'A magnetic force acts on it.'),
      mc('medium', 'The electric cell connections are reversed and the switch is then closed. What happens to the wire between the magnetic poles?', ['It moves in the opposite direction', 'It moves in the same direction', 'It does not move at all', 'It turns around itself'], 'The current is reversed, so what happens to the force?'),
      fill('medium', 'A current-carrying wire is affected by a magnetic force when it is placed ___ to the magnetic field.', ['perpendicular', 'far away', 'parallel'], 'Remember how the rod lies between the poles N and S.'),
      tf('The metal rod moves between the magnetic poles even if the switch is open.', false, 'Does a current flow when the switch is open?')
    ] },
  { id: 'F6', lesson: 3, concept: 'Structure of a simple electric motor',
    explain: 'A direct current (DC) motor consists of a coil of insulated copper wire that is free to rotate between the poles of a strong permanent magnet. The coil is connected to the battery through a commutator (a metal cylinder split into two mutually insulated halves) and two graphite brushes that act as contact points (in and out) for the current.',
    variants: [
      match('medium', 'Match each part of the motor with its description.', [['Coil', 'Rotates between the poles'], ['Graphite brushes', 'Contact points for the current'], ['Permanent magnet', 'Source of the magnetic field'], ['Split cylinder', 'Two insulated halves']], 'Start with the part that moves.'),
      mc('easy', 'What is the function of the two graphite brushes in an electric motor?', ['Passing electric current to the coil', 'Increasing the circuit resistance', 'Generating a magnetic field', 'Reducing the coil rotational speed'], 'They touch the split cylinder while it turns.'),
      t(15, 'Which part of an electric motor rotates?', ['The coil', 'The permanent magnet', 'The battery'], 'It is the part that carries the current between the poles.'),
      tf('The two halves of the split cylinder in a motor are insulated from each other.', true, 'Why was the cylinder split?')
    ] },
  { id: 'F7', lesson: 3, concept: 'Operating principle of the motor: torque',
    explain: 'When a current flows through the motor coil, a magnetic force acts on each of its two long sides. The two forces are equal in magnitude, opposite in direction, and act along different lines of action. They form a couple that causes the coil to rotate. Turning a steering wheel with both hands is an example of torque.',
    variants: [
      multi('medium', 'What describes the two forces acting on the long sides of a motor coil?', ['Equal in magnitude', 'Opposite in direction', 'Act along different lines of action'], ['Act in the same direction'], 'Think of your two hands on a steering wheel.'),
      term('The turning effect of two forces that are equal in magnitude, opposite in direction, and act along different lines of action.', 'Torque', ['Current intensity', 'Potential difference', 'Magnetic field'], 'We use it when we turn a steering wheel.'),
      t(16, 'Which real-life example shows torque?', ['Turning a steering wheel with both hands', 'Pushing a heavy box along the floor', 'A ball falling straight to the ground'], 'Look for a rotation caused by two forces.'),
      mc('medium', 'What happens to the motor coil when an electric current flows through it?', ['It rotates about its axis', 'It moves in a straight line', 'It sticks to one of the poles', 'It shrinks and gets shorter'], 'One side is forced up, and the opposite side is forced down.')
    ] },
  { id: 'F8', lesson: 3, concept: 'Factors that increase the torque on a motor coil',
    explain: 'The torque acting on a motor coil increases by increasing the current intensity through the coil, the number of coil turns, the area of the coil, and the magnetic field strength (more powerful magnets or a larger number of magnets).',
    variants: [
      multi('medium', 'Which of the following increases the torque acting on a motor coil?', ['Increasing the current intensity', 'Increasing the number of coil turns', 'Increasing the area of the coil'], ['Using a weaker magnet'], 'Three factors are about the coil and what flows in it.'),
      mc('easy', 'How can we increase the magnetic field strength in a motor?', ['By using more magnets', 'By using a shorter wire', 'By opening the switch', 'By removing the brushes'], 'Think about the source of the field.'),
      tf('Increasing the number of magnets in a motor decreases the torque on its coil.', false, 'What happens to the magnetic field strength?'),
      t(16, 'What happens to the torque of a motor when the current intensity in its coil increases?', ['It increases', 'It decreases', 'It does not change'], 'A larger current means a larger force on the two sides.'),
      mc('medium', 'A fan rotates slowly. Which change makes its motor rotate faster?', ['Increasing the current in the coil', 'Reducing the number of coil turns', 'Using a weaker permanent magnet', 'Making the area of the coil smaller'], 'Three of these changes decrease the torque.')
    ] },
  { id: 'F9', lesson: 3, concept: 'Applications of the electric motor',
    explain: 'An electric motor converts electrical energy into mechanical (kinetic) energy. It is used in blenders, fans, washing machines, electric cars and the metro. An electric drill is set to a low speed for loosening or tightening screws, and to a very high speed for drilling into walls.',
    variants: [
      mc('easy', 'An electric motor converts energy from …', ['electrical to mechanical', 'mechanical to electrical', 'thermal to electrical', 'light to electrical'], 'What goes into a fan, and what do we get from it?'),
      multi('easy', 'Which of these appliances work with an electric motor?', ['Fan', 'Blender', 'Washing machine'], ['Light bulb'], 'Look for appliances with a part that rotates.'),
      mc('medium', 'Why is the electric drill set to a low speed when tightening screws?', ['To ensure accuracy and protect the screw head', 'To give enough energy to penetrate a hard surface', 'To convert mechanical energy into electrical energy', 'Because the motor cannot rotate at a high speed'], 'What might happen if it rotated very fast?'),
      t(16, 'Which speed suits an electric drill when drilling into walls?', ['A very high speed', 'A low speed', 'The speed does not matter'], 'The surface is hard and needs a lot of energy.')
    ] },
  { id: 'F10', lesson: 3, concept: 'The electric generator and its operating principle',
    explain: 'An electric generator converts mechanical (kinetic) energy into electrical energy. Its coil is rotated between the poles of a magnet by a source of mechanical energy. As the coil cuts through the magnetic field lines, an electromotive force is generated, causing electric current to flow through the external circuit.',
    variants: [
      mc('easy', 'What is the energy conversion in an electric generator?', ['Mechanical to electrical', 'Electrical to mechanical', 'Electrical to light', 'Thermal to mechanical'], 'It works in the reverse way of a motor.'),
      mc('medium', 'What is the operating principle of an electric generator based on?', ['An electromotive force generated in a coil rotated in a magnetic field', 'A torque produced on a current-carrying coil placed in a magnetic field', 'The heating effect of an electric current that flows in a thin wire', 'The magnetic effect of an electric current that flows in a wire'], 'We turn the coil ourselves. What do we get from it?'),
      order('medium', 'Arrange what happens in an electric generator.', ['The coil is rotated between the poles', 'The coil cuts the magnetic field lines', 'An electromotive force is generated', 'Current flows in the external circuit'], 'Begin with the motion and end with the current.'),
      table('medium', 'Classify each statement by the device.', ['Motor', 'Generator'], [['Input energy is electrical', 0], ['Input energy is mechanical', 1], ['Turns the blades of a fan', 0], ['Lights a bulb when we rotate it', 1]], 'Ask: what do we give to the device first?'),
      tf('If we rotate the coil of a small toy motor by hand, it can light an LED lamp connected to it.', true, 'A motor can be operated in reverse.')
    ] },
  { id: 'F11', lesson: 3, concept: 'Rotational speed and the uses of the generator',
    explain: 'The electromotive force produced by a generator increases as its rotational speed increases, so the bicycle lamp powered by a dynamo becomes brighter as the wheel rotates faster. In power stations, waterfalls, steam or wind turn huge turbines that drive the coils of large generators. They produce alternating current, which can be transmitted with relatively low energy losses and can be converted into direct current. Emergency generators provide power during power outages.',
    variants: [
      mc('easy', 'What happens to a bicycle lamp powered by a dynamo as the wheel rotates faster?', ['It becomes brighter', 'It becomes dimmer', 'It does not change', 'It goes out'], 'The coil rotates faster, so what happens to the electromotive force?'),
      mc('medium', 'Why does a bicycle lamp light up when the shaft of the dynamo rotates?', ['The dynamo converts motion into electricity', 'The dynamo is a battery charged at home', 'Friction heats the filament of the lamp', 'The wheel is made of a magnetic material'], 'This bicycle needs no batteries.'),
      multi('medium', 'From which sources do the turbines of power stations obtain their energy?', ['Waterfalls', 'Steam', 'Wind'], ['Batteries'], 'Look for what can turn a huge turbine.'),
      multi('medium', 'What are the advantages of alternating current?', ['It is transmitted with relatively low energy losses', 'It can be converted into direct current'], ['It is supplied by batteries', 'Its intensity is always constant'], 'It is the current that reaches our homes from far away.'),
      t(15, 'Which type of electric current is used in homes?', ['Alternating (AC)', 'Direct (DC)', 'Both, half and half'], 'It is produced by the generators of power stations.'),
      mc('easy', 'When are emergency generators used in hospitals?', ['During power outages', 'When the lamps get brighter', 'When phones are charging', 'When devices are turned off'], 'Their name tells you about the situation.')
    ] },
  { id: 'F12', lesson: 3, boss: true, concept: 'Big challenge: analysing motors and magnets',
    explain: 'The rotation of a motor is reversed by reversing the current or by reversing the poles of the magnet. An electromagnet gets stronger with more turns or a greater current. A generator whose coil terminals are connected to a split-ring commutator generates a direct current (DC).',
    variants: [
      z(multi('hard', 'Which two methods, each on its own, reverse the direction of rotation of a motor coil?', ['Reversing the poles of the electric cell', 'Reversing the poles of the magnet'], ['Increasing the number of turns', 'Increasing the current intensity'], 'The force depends on the direction of the current and of the field.')),
      z(mc('hard', 'Two electromagnets have the same core. The first has 50 turns and a current of 1 ampere; the second has 100 turns and 2 amperes. Which attracts more paper clips?', ['The second one', 'The first one', 'Both attract the same number', 'Neither attracts any clips'], 'Compare the two factors: the turns and the current.')),
      z(mc('hard', 'The coil terminals of a generator are connected to a split-ring commutator. What type of current flows in its external circuit?', ['A direct current', 'An alternating current', 'A current that keeps reversing', 'No current flows at all'], 'Compare it with the generators of power stations, which are of a different type.')),
      z(mc('hard', 'A student rotated the fan of a toy motor by hand, but the LED lamp connected to it did not light up. What should the student try first?', ['Reversing the connection of the lamp', 'Adding a large resistor to the circuit', 'Rotating the small fan more slowly', 'Taking the magnet out of the motor'], 'An LED lights up when the current flows through it in a particular direction.'))
    ] },
  { id: 'F13', lesson: 3, bonus: true, concept: 'Enrichment: the electric bell',
    explain: 'When the bell button is pressed, the circuit is closed, the core is magnetized and attracts the metal strip, so the hammer strikes the gong. At the same moment the circuit opens, the electromagnet loses its magnetism, and the strip returns due to its elasticity. This cycle repeats rapidly.',
    variants: [
      order('medium', 'Arrange what happens in an electric bell after the button is pressed.', ['The circuit is closed', 'The soft iron core is magnetized', 'The hammer strikes the gong', 'The circuit opens and the strip returns'], 'Begin with the flow of the current.'),
      mc('easy', 'On which part is the operation of an electric bell based?', ['An electromagnet', 'A permanent magnet', 'A rotating coil', 'A thin filament'], 'A part that attracts the metal strip and then releases it.'),
      mc('medium', 'Why does the metal strip of the bell return to its original position after the circuit opens?', ['Because of its elasticity', 'Because the gong attracts it', 'Because the current heats it', 'Because the hammer pushes it'], 'The strip is flexible. What does a bent ruler do when you let it go?')
    ] }
];

/* The same generated pictures as the Arabic file (science/assets/p3e_*.webp). The label never states the answer. */
const SCENE = {
  pylons: ['Two towers with wires at sunset', 'p3e_pylons'], copper: ['A roll of metal wire', 'p3e_copper'], battery: ['A cylindrical battery', 'p3e_battery'],
  torch: ['A hand torch', 'p3e_torch'], power: ['A portable charger connected to a phone', 'p3e_powerbank'], ecar: ['A car connected to a charging point', 'p3e_ecar'], radio: ['A hand turning a round knob on a radio', 'p3e_radio'],
  filament: ['A glass bulb with a glowing wire inside', 'p3e_filament'], pendant: ['Three light bulbs hanging in a room', 'p3e_pendant'], house: ['A room with a ceiling fan, a television and a lamp', 'p3e_house'], washer: ['A washing machine', 'p3e_washer'],
  fan: ['A desk fan', 'p3e_fan'], iron: ['An iron on an ironing board', 'p3e_iron'], kettle: ['An electric kettle', 'p3e_kettle'], bulbs: ['Two light bulbs of different shapes', 'p3e_bulbs'], overload: ['A power strip with many plugs in it', 'p3e_overload'],
  compass: ['A compass on a table beside a wire', 'p3e_compass'], crane: ['A crane lifting pieces of metal', 'p3e_crane'], horseshoe: ['A U-shaped magnet', 'p3e_horseshoe'],
  screw: ['A tool driving a screw into a piece of wood', 'p3e_screw'], drill: ['A tool making a hole in a wall', 'p3e_drill'], toyfan: ['A small motor with a fan and a hand close to it', 'p3e_toyfan'],
  bike: ['A bicycle at night with its lamp on', 'p3e_bike'], dam: ['A dam with water rushing out', 'p3e_dam'], genset: ['A portable generator', 'p3e_genset']
};
const ADD = {
  D1: { 3: 'copper' }, D7: { 5: 'battery' }, D8: { 3: 'battery' }, D10: { 1: 'torch', 2: 'power', 3: 'ecar' }, D11: { 4: 'radio', 5: 'radio' }, D12: { 2: 'filament', 3: 'filament' },
  E8: { 1: 'house', 3: 'pendant', 4: 'washer' }, E9: { 3: 'fan' }, E10: { 2: 'iron' }, E11: { 2: 'bulbs', 3: 'overload' }, E12: { 5: 'kettle' },
  F1: { 3: 'compass' }, F3: { 2: 'crane' }, F6: { 3: 'fan' }, F9: { 3: 'screw', 4: 'drill' }, F10: { 5: 'toyfan' }, F11: { 1: 'bike', 2: 'bike', 5: 'pylons', 6: 'genset' }
};
window.IDEAS.forEach(idea => Object.entries(ADD[idea.id] || {}).forEach(([n, k]) => {
  const v = idea.variants[n - 1];
  Object.assign(v, { fig: 'p3Photo', pic: { src: [SCENE[k][1]], label: SCENE[k][0] } });
}));
})();
