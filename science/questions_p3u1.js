/* Prep 3 Science (Languages) · Unit 1: Chemical Reactions and Their Environmental Impacts
   From the ministry's English book "Discover and Learn" 2026/2027, first term (pages 2-33): activities, "Based on the above, we conclude that",
   "Check Your Understanding", Life and Technological Applications, and the assessments of the three lessons.
   Lessons: 1 Types of Chemical Reactions (pp. 2-14) · 2 Combustion Reactions and Environmental Pollution (pp. 15-24) · 3 Smoking and Its Hazards (pp. 25-33)
   Ideas: A = lesson 1, B = lesson 2, C = lesson 3. Same ids, phrasings and answer order as questions_p3u1_ar.js; the wording follows the English book.
   Hard questions only in the Boss ideas (A15, B12, C10). A16 is bonus (Enrichment Information, p. 7).
   Review notes (answers worked out from the book's text, not printed word for word):
   - p. 7 "Check Your Understanding" (which metals give hydrogen): from the reactivity series and its rules, p. 6.
   - p. 11 "Check Your Understanding" (sodium chloride or aluminum with silver nitrate): from pp. 8, 9 and 11.
   - p. 13 (magnesium with bromine) and p. 14 question 5 (magnesium with the acid): from the definitions on p. 13.
   - Oxygen molecules (pp. 19 and 24): by proportion from equations 1, 2 and 3 on p. 19.
   - Sodium hydroxide with the universal indicator: the text of p. 10 says "usually violet", figure 19 (p. 9) shows blue; the text is used and blue is never an option.
   - p. 24 question 1(4) (matchstick head): "antimony sulphide" is not in the lesson text, so only potassium chlorate is asked (p. 17).
   Not asked: paper-clip models, "Be an Environmental Engineer", research activities, the issue for discussion, the paragraph and the tips, the definition of
   acid rain (not defined in the lesson), the steps of the bottle experiment (only its observation is asked), fertility and fetal health (p. 29), and statistics (pp. 28, 30). */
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
const why = (level, q, parts, extra, hint) => ({ type: 'build', style: 'why', mode: 'normal', level, q, parts, extra, hint });
const z = v => Object.assign(v, { mode: 'boss', level: 'hard' });

window.CHAPTER = { id: 'p3-lang-u1', title: 'Chemical Reactions and Their Environmental Impacts', grade: 'Prep 3', track: 'Languages' };

window.IDEAS = [
  /* ---------- Lesson 1 · Types of Chemical Reactions (pages 2-14) ---------- */
  { id: 'A1', lesson: 1, concept: 'What a chemical reaction is and how we know it happened',
    explain: 'In a chemical reaction, bonds in the molecules of the reactants are broken and new bonds form in the molecules of the products, so new substances with different properties are formed. Signs of a reaction: a change in colour or odour, gas evolution, a precipitate, or emission of light and heat.',
    variants: [
      term('A process in which bonds are broken in molecules of reactants and new bonds are formed in molecules of products.', 'Chemical reaction', ['Physical change', 'Melting', 'Condensation'], 'It gives new substances with different properties.'),
      t(15, 'What happens to the bonds in the molecules of the reactants during a chemical reaction?', ['They are broken', 'They stay the same', 'They get stronger', 'They freeze'], 'Atoms must separate first before they can join in a new way.'),
      multi('easy', 'Which of the following show that a chemical reaction has occurred?', ['Gas evolution', 'Formation of a precipitate', 'Emission of light and heat'], ['Cutting a substance into pieces'], 'Look for signs that a new substance has appeared.'),
      tf('The products of a chemical reaction have the same properties as the reactants.', false, 'Think: what is made when new bonds are formed?'),
      mc('easy', 'On what basis are chemical reactions classified into main types?', ['How atoms or ions rearrange and bond', 'The colours of the reactants', 'The mass of the reactants', 'The kind of container that is used'], 'Think about what the particles do after the old bonds break.')
    ] },
  { id: 'A2', lesson: 1, concept: 'Direct combination reactions',
    explain: 'In direct combination reactions, two or more substances combine to form a new compound: A + B → AB. An example is the combination of metals with oxygen when they are heated in air.',
    variants: [
      term('Reactions in which two or more substances combine to form a new compound.', 'Direct combination', ['Decomposition', 'Single replacement', 'Double replacement'], 'We start with more than one substance and end with only one.'),
      mc('easy', 'Which model represents a direct combination reaction?', ['A + B → AB', 'AB → A + B', 'A + BC → AC + B', 'AB + CD → AD + CB'], 'Count the products: there must be only one.'),
      mc('medium', 'Burning steel wool in air is an example of a … reaction.', ['direct combination', 'thermal decomposition', 'single replacement', 'double replacement'], 'Iron and oxygen take part, and one compound is produced.'),
      mc('easy', 'What is the type of the reaction 2Mg + O₂ → 2MgO?', ['Direct combination', 'Decomposition', 'Single replacement', 'Neutralization'], 'Two substances before the arrow, one substance after it.'),
      t(12, 'How many new compounds are produced by the reaction A + B → AB?', ['One compound', 'Two compounds', 'Three compounds'], 'Look at what comes after the arrow.')
    ] },
  { id: 'A3', lesson: 1, concept: 'Reaction of metals with oxygen',
    explain: 'Magnesium burns with a bright white flame and produces white magnesium oxide. Steel wool burns with bright sparks and mainly produces magnetic iron oxide Fe₃O₄. Copper does not burn with a visible flame; a black layer of copper oxide forms on its surface. So magnesium is more reactive than iron, and iron is more reactive than copper.',
    variants: [
      match('easy', 'Match each metal with what happens when it is heated in a Bunsen flame.', [['Magnesium', 'Burns with a bright white flame'], ['Steel wool', 'Burns with bright sparks'], ['Copper', 'A black layer forms on its surface']], 'The most reactive metal gives the strongest light.'),
      t(15, 'What is the colour of the substance produced by burning magnesium?', ['White', 'Black', 'Red', 'Blue'], 'The product is magnesium oxide powder.'),
      mc('medium', 'A copper wire was heated in a flame and a black layer formed on its surface. What is this layer?', ['Copper oxide', 'Copper carbonate', 'Copper sulphate', 'Pure copper'], 'Copper combined with a gas from the air.'),
      mc('easy', 'Why must safety goggles be worn when magnesium burns?', ['The intense light comes with ultraviolet radiation that may damage the retina', 'The gas that evolves has a choking odour that irritates the eyes and nose', 'The burning ribbon turns into a liquid that splashes on the face', 'The black substance that forms makes the experiment hard to see'], 'Think about how strong the glare is.'),
      order('medium', 'Arrange the metals from the most reactive with oxygen to the least reactive.', ['Magnesium', 'Iron', 'Copper'], 'Compare: a bright flame, then sparks, then no visible flame.'),
      tf('Copper burns in a Bunsen flame with a bright white flame.', false, 'Remember what appeared on the surface of the copper wire.')
    ] },
  { id: 'A4', lesson: 1, concept: 'Decomposition reactions',
    explain: 'In decomposition reactions, some compounds decompose into simpler components using a form of energy such as heat or light: AB → A + B. Red mercury oxide decomposes on heating into silver-coloured mercury and oxygen gas, and calcium carbonate decomposes into calcium oxide and carbon dioxide gas.',
    variants: [
      term('Reactions in which some compounds break down into simpler components using a form of energy.', 'Decomposition', ['Direct combination', 'Neutralization', 'Precipitation'], 'We start with one substance and end with more than one.'),
      t(15, 'Which gas evolves when red mercury oxide is heated?', ['Oxygen', 'Hydrogen', 'Nitrogen', 'Carbon dioxide'], 'The compound is made of two elements: mercury and one other.'),
      mc('easy', 'What is the colour of the mercury produced by heating red mercury oxide?', ['Silver', 'Red', 'Black', 'White'], 'The product is a shiny liquid metal.'),
      mc('medium', 'Which gas is produced by heating calcium carbonate?', ['Carbon dioxide', 'Oxygen', 'Hydrogen', 'Carbon monoxide'], 'Complete: CaCO₃ → CaO + ?'),
      multi('medium', 'Which of the following can make some compounds break down in decomposition reactions?', ['Heat', 'Light'], ['Darkness', 'Cooling'], 'The compound needs energy to break down.'),
      table('medium', 'Classify each reaction by its type.', ['Direct combination', 'Decomposition'], [['2HgO → 2Hg + O₂', 1], ['2Cu + O₂ → 2CuO', 0], ['CaCO₃ → CaO + CO₂', 1], ['3Fe + 2O₂ → Fe₃O₄', 0]], 'Count the substances before and after the arrow.')
    ] },
  { id: 'A5', lesson: 1, concept: 'What single replacement is',
    explain: 'In single replacement reactions, one element replaces another element in one of its compounds: A + BC → AC + B. Its types include replacement of the hydrogen in an acid by a metal, replacement of the hydrogen in water by a metal, and replacement of a metal by a more reactive one in its salt solution.',
    variants: [
      term('Reactions in which one element takes the place of another element in one of its compounds.', 'Single replacement', ['Double replacement', 'Direct combination', 'Decomposition'], 'Only one element moves in, and one moves out.'),
      mc('easy', 'Which model represents a single replacement reaction?', ['A + BC → AC + B', 'A + B → AB', 'AB → A + B', 'AB + CD → AD + CB'], 'Look for a free element that enters the compound while another one leaves it.'),
      multi('medium', 'Which of the following are types of single replacement reactions?', ['A metal replaces the hydrogen in an acid', 'A metal replaces the hydrogen in water', 'A metal replaces a less reactive metal in its salt solution'], ['Two salt solutions exchange their ions'], 'In each type, one free element takes the place of another.'),
      mc('medium', 'What is the type of the reaction Zn + CuSO₄ → ZnSO₄ + Cu?', ['Single replacement', 'Double replacement', 'Decomposition', 'Direct combination'], 'Where was copper before the reaction? What took its place?')
    ] },
  { id: 'A6', lesson: 1, concept: 'Replacement of hydrogen in an acid by a metal',
    explain: 'Reactive metals react with dilute hydrochloric acid, forming a metal chloride, and hydrogen gas evolves and burns with a pop sound: Mg + 2HCl → MgCl₂ + H₂.',
    variants: [
      t(15, 'Which gas evolves when magnesium reacts with dilute hydrochloric acid?', ['Hydrogen', 'Oxygen', 'Carbon dioxide', 'Chlorine'], 'It burns with a pop sound near a lighted splint.'),
      mc('easy', 'How do we test for the hydrogen gas evolving from the test tube?', ['A lighted splint makes it burn with a pop sound', 'It turns limewater turbid when it passes through it', 'It has a choking odour that we can smell', 'It has a reddish-brown colour that we can see'], 'The test depends on the flammability of this gas.'),
      fill('medium', 'When a reactive metal reacts with dilute hydrochloric acid, a metal ___ is formed and hydrogen gas evolves.', ['chloride', 'sulphate', 'oxide', 'carbonate'], 'Look at the symbols of the acid: HCl.'),
      mc('medium', 'Which salt is produced when magnesium reacts with dilute hydrochloric acid?', ['MgCl₂', 'MgO', 'MgSO₄', 'MgCO₃'], 'Magnesium takes the place of hydrogen in the acid.'),
      order('medium', 'Arrange the steps for testing the gas produced by the reaction of magnesium with the acid.', ['Place the magnesium ribbon in the test tube', 'Add dilute hydrochloric acid', 'Close the mouth of the tube for a few seconds', 'Carefully bring a lighted splint close to the mouth'], 'We collect the gas first, then we test it.')
    ] },
  { id: 'A7', lesson: 1, concept: 'The chemical reactivity series',
    explain: 'The chemical reactivity series is the arrangement of metal elements in a descending order according to their chemical reactivity. Most reactive: potassium, sodium, lithium, barium and calcium. Moderately reactive: magnesium, aluminum, zinc, iron, tin and lead. Then hydrogen, the reference for comparison. Least reactive: copper, mercury and silver. Inactive: platinum and gold.',
    variants: [
      term('The arrangement of metal elements in a descending order according to how strongly they react.', 'Reactivity series', ['Periodic table', 'Combustion triangle', 'Universal indicator'], 'It starts with potassium and ends with gold.'),
      t(12, 'Which element is the reference for comparison in the chemical reactivity series?', ['Hydrogen', 'Oxygen', 'Carbon', 'Iron'], 'It is a nonmetal that metals may replace in dilute acids.'),
      t(12, 'Which of these metals is at the top of the chemical reactivity series?', ['Potassium', 'Gold', 'Copper', 'Iron'], 'Its symbol is K.'),
      table('medium', 'Classify the metals according to their chemical reactivity.', ['Most reactive', 'Moderately reactive', 'Inactive'], [['Sodium', 0], ['Calcium', 0], ['Zinc', 1], ['Iron', 1], ['Gold', 2], ['Platinum', 2]], 'Metals used for jewellery stay shiny because they do not react easily.'),
      order('medium', 'Arrange the metals from the most reactive to the least reactive.', ['Sodium', 'Magnesium', 'Iron', 'Copper', 'Gold'], 'Start with the one that reacts violently with cold water.')
    ] },
  { id: 'A8', lesson: 1, concept: 'Using the series to predict reactions with acids',
    explain: 'Metals that precede hydrogen in the series replace it in dilute acids. Metals that follow hydrogen do not react with dilute acids or water because they cannot replace the hydrogen. The more reactive the metal, the faster the bubbles evolve.',
    variants: [
      multi('medium', 'Small pieces of these metals are placed separately in dilute hydrochloric acid. In which cases does hydrogen gas evolve?', ['Zinc', 'Iron'], ['Copper', 'Silver'], 'Find the place of each metal: does it precede or follow hydrogen?'),
      why('medium', 'Silver does not react with dilute hydrochloric acid.', ['Because silver follows hydrogen in the reactivity series', 'so it cannot replace the hydrogen of the acid'], ['Because silver precedes hydrogen in the reactivity series', 'so it forms a layer of blue silver chloride'], 'Start with the place of the metal, then say what this leads to.'),
      mc('medium', 'Equal masses of zinc, iron and copper are placed in the dilute acid. In which tube do the bubbles evolve fastest?', ['The zinc tube', 'The iron tube', 'The copper tube', 'All three tubes are the same'], 'The earlier the metal comes in the series, the faster it reacts.'),
      tf('Copper replaces the hydrogen of dilute hydrochloric acid.', false, 'Copper comes after hydrogen in the series.'),
      mc('medium', 'Three tubes contain equal masses of zinc (1), lead (2) and magnesium (3). An equal volume of dilute acid is added to each. What is their order from the most gas to the least gas after one minute?', ['(3), then (1), then (2)', '(1), then (2), then (3)', '(2), then (1), then (3)', '(1), then (3), then (2)'], 'First arrange the three metals in the reactivity series.')
    ] },
  { id: 'A9', lesson: 1, concept: 'Replacement of hydrogen in water by a metal',
    explain: 'Sodium floats on water because its density is lower than the density of water, and it moves rapidly because it reacts instantly and violently, producing an alkaline sodium hydroxide solution and hydrogen gas: 2Na + 2H₂O → 2NaOH + H₂. Magnesium needs hot water to begin reacting because it is less reactive than sodium.',
    variants: [
      mc('easy', 'Why does a piece of sodium float on the surface of water?', ['Its density is lower than that of water', 'It does not react with water at all', 'It is denser than the water below it', 'The water in the trough is very cold'], 'Compare the two in the property that decides whether things float or sink.'),
      t(15, 'In which liquid is sodium usually kept?', ['Kerosene', 'Water', 'Vinegar', 'Hydrochloric acid'], 'It is a liquid that sodium does not react with.'),
      mc('medium', 'Which solution is produced when sodium reacts with water?', ['Sodium hydroxide', 'Sodium chloride', 'Sodium carbonate', 'Sodium nitrate'], 'The metal takes the place of only one hydrogen atom in H₂O.'),
      why('medium', 'Sodium reacts instantly with cold water, whereas magnesium needs hot water.', ['Because magnesium is less reactive than sodium', 'so it needs thermal energy to begin reacting'], ['Because magnesium is more reactive than sodium', 'so it dissolves in cold water without reacting'], 'Compare the places of the two metals in the series.'),
      mc('medium', 'What is used to extinguish sodium fires?', ['Dry sand', 'Cold water', 'Hot water', 'Kerosene'], 'Choose a material that does not react with sodium and does not burn.'),
      tf('Magnesium reacts with cold water as violently as sodium does.', false, 'Remember the two tubes: in which water did the bubbles appear?')
    ] },
  { id: 'A10', lesson: 1, concept: 'Replacement of a metal by another in its salt solution',
    explain: 'A metal that comes earlier in the series can replace the metal that follows it in its salt solutions. When a zinc rod is immersed in blue copper sulphate solution, the blue colour gradually fades and red copper deposits. Silverware is cleaned with aluminum foil in boiling water with sodium bicarbonate because aluminum is more reactive than silver.',
    variants: [
      mc('easy', 'What happens to the blue colour of copper sulphate solution when a zinc rod is immersed in it?', ['It gradually fades', 'It becomes darker', 'It turns violet', 'It does not change'], 'Copper ions give the solution its colour, and they are leaving it.'),
      t(15, 'What is the colour of the copper that deposits on the zinc rod?', ['Red', 'White', 'Blue', 'Green'], 'Remember the colour of copper wires.'),
      multi('medium', 'Which metals can replace copper in copper sulphate solution?', ['Magnesium', 'Zinc', 'Iron'], ['Silver'], 'The metal must come before copper in the series.'),
      why('medium', 'Aluminum foil is used to restore the luster of silverware.', ['Because aluminum is more reactive than silver', 'so it replaces silver in the black silver sulphide'], ['Because silver is more reactive than aluminum', 'so the foil dissolves in the silver'], 'Compare their reactivity first, then say what happens in the black layer.'),
      mc('medium', 'What is the colour of the zinc sulphate solution produced by the reaction?', ['Colourless', 'Blue', 'Red', 'Violet'], 'What happened to the colour of the first solution as time passed?'),
      mc('medium', 'Which reaction does NOT occur?', ['Silver + copper sulphate solution', 'Zinc + copper sulphate solution', 'Magnesium + copper sulphate solution', 'Aluminum + silver nitrate solution'], 'A metal cannot replace another one that comes before it.')
    ] },
  { id: 'A11', lesson: 1, concept: 'What double replacement is',
    explain: 'Double replacement is a reaction between two ionic compounds, usually in an aqueous solution, in which the anions and cations exchange their positions to form two new compounds: AB + CD → AD + CB. A cation is a positive ion such as Na⁺ and an anion is a negative ion such as Cl⁻. Examples: an acid with an alkali, an acid with a salt, and two salt solutions.',
    variants: [
      term('A reaction between two ionic compounds in which the anions and cations exchange their positions.', 'Double replacement', ['Single replacement', 'Decomposition', 'Direct combination'], 'The exchange happens in both compounds.'),
      t(12, 'What do we call a positive ion such as Na⁺?', ['Cation', 'Anion', 'Electron', 'Neutron'], 'The negative ion, such as Cl⁻, is called an anion.'),
      mc('easy', 'Which model represents a double replacement reaction?', ['AB + CD → AD + CB', 'A + BC → AC + B', 'A + B → AB', 'AB → A + B'], 'Two compounds before the arrow and two new compounds after it.'),
      multi('medium', 'Which of the following are examples of double replacement?', ['An acid with an alkali', 'An acid with a salt', 'Two salt solutions'], ['A metal with an acid'], 'Leave out the reaction that has a free element.'),
      mc('medium', 'Reaction (X):\n2Na + 2H₂O → 2NaOH + H₂\nReaction (Y):\nNaOH + HCl → NaCl + H₂O\nWhich statement is correct?', ['X is single replacement, while Y is double replacement', 'X is double replacement, while Y is single replacement', 'Both X and Y are single replacement reactions', 'Both X and Y are double replacement reactions'], 'In which reaction is there a free element before the arrow?')
    ] },
  { id: 'A12', lesson: 1, concept: 'Neutralization and the universal indicator',
    explain: 'The reaction of an acid with an alkali producing a salt and water is called a neutralization reaction: HCl + NaOH → NaCl + H₂O. Sodium hydroxide solution usually turns violet with the universal indicator. As the acid is added gradually it turns green at the neutralization point, and with more acid it turns yellow, then orange, and may reach red.',
    variants: [
      term('A reaction of an acid with an alkali producing a salt and water.', 'Neutralization', ['Precipitation', 'Combustion', 'Decomposition'], 'The solution produced is neither acidic nor alkaline.'),
      t(15, 'What is the colour of the universal indicator at the neutralization point?', ['Green', 'Red', 'Violet', 'Orange'], 'It is in the middle of the indicator colours.'),
      order('medium', 'An acid is added gradually to sodium hydroxide solution with the universal indicator. Arrange the colours as they appear.', ['Violet', 'Green', 'Yellow', 'Orange', 'Red'], 'Start with the alkali, then neutral, then more and more acidic.'),
      mc('easy', 'What are the two products of the reaction of dilute hydrochloric acid with sodium hydroxide?', ['Sodium chloride and water', 'Sodium chloride and hydrogen', 'Sodium carbonate and water', 'Sodium and chlorine'], 'Acid + alkali → a salt + something we drink every day.'),
      mc('medium', 'A solution turned red with the universal indicator. What do we conclude?', ['It is strongly acidic', 'It is neutral', 'It is strongly alkaline', 'It is pure water'], 'This colour appears after more and more hydrochloric acid is added.')
    ] },
  { id: 'A13', lesson: 1, concept: 'An acid with a salt, and precipitation reactions',
    explain: 'Hydrochloric acid reacts with sodium carbonate producing sodium chloride and carbonic acid, which decomposes into water and carbon dioxide that turns limewater turbid. Silver nitrate with sodium chloride gives a white precipitate of silver chloride, which is insoluble in water and turns violet when exposed to light. Hard water is treated with sodium carbonate to precipitate calcium and magnesium salts.',
    variants: [
      mc('easy', 'Which gas is produced when dilute hydrochloric acid reacts with sodium carbonate?', ['Carbon dioxide', 'Hydrogen', 'Oxygen', 'Carbon monoxide'], 'This gas turns clear limewater turbid.'),
      t(15, 'What is the colour of the silver chloride precipitate when it forms?', ['White', 'Red', 'Blue', 'Black'], 'It has the same colour as table salt.'),
      mc('medium', 'Why does silver chloride precipitate when silver nitrate and sodium chloride solutions are mixed?', ['It is insoluble in water', 'It is lighter than water', 'It changes into a gas', 'It reacts with the glass'], 'We cannot see dissolved substances as a solid in the tube.'),
      mc('medium', 'What happens to the silver chloride precipitate when it is exposed to light for a while?', ['It turns violet', 'It dissolves in water', 'It gives off a gas', 'It turns green'], 'Light changes its white colour.'),
      term('Water that contains a high percentage of calcium and magnesium salts.', 'Hard water', ['Distilled water', 'Limewater', 'Pure water'], 'It causes solid deposits inside pipes and water heaters.'),
      why('medium', 'Sodium carbonate is added to hard water at water treatment plants.', ['Because carbonate ions combine with calcium and magnesium ions', 'forming insoluble precipitates that can be removed easily'], ['Because it increases the calcium salts in the water', 'forming toxic gases that evolve from the water'], 'Think: how can we take dissolved salts out of water?'),
      match('medium', 'Match each reaction with the sign that it has occurred.', [['Hydrochloric acid + sodium carbonate', 'A gas that turns limewater turbid'], ['Silver nitrate + sodium chloride', 'A white precipitate forms'], ['Zinc + copper sulphate', 'The blue colour fades']], 'Start with the reaction that gives a salt that does not dissolve.')
    ] },
  { id: 'A14', lesson: 1, concept: 'Oxidation and reduction in terms of electron transfer',
    explain: 'Oxidation is a process in which an atom or ion loses one electron or more, and reduction is a process in which it gains one electron or more; they occur at the same time. The oxidizing agent gains electrons and the reducing agent loses them. When zinc reacts with copper sulphate, zinc loses two electrons, so it is oxidized and is the reducing agent. Copper ions gain them, so they are reduced, and copper sulphate is the oxidizing agent.',
    variants: [
      term('A chemical process in which an atom or ion loses one electron or more.', 'Oxidation', ['Reduction', 'Neutralization', 'Precipitation'], 'In the process that happens with it, electrons are gained.'),
      term('The substance that gains one electron or more during a chemical reaction.', 'Oxidizing agent', ['Reducing agent', 'Catalyst', 'Precipitate'], 'It is itself reduced, and it causes the other process to happen to the other substance.'),
      tf('Oxidation and reduction are concurrent processes: they occur at the same time.', true, 'If one atom loses an electron, where does the electron go?'),
      mc('medium', 'When a zinc rod is immersed in copper sulphate solution, zinc …', ['is oxidized', 'is reduced', 'turns blue', 'gains electrons'], 'Look: Zn → Zn²⁺ + 2e⁻'),
      why('medium', 'Zinc is considered a reducing agent when it reacts with copper sulphate solution.', ['Because a zinc atom loses two electrons', 'which copper ions gain and change into atoms'], ['Because a zinc atom gains two electrons', 'which sulphate ions lose and change into a gas'], 'The reducing agent is the one that gives electrons.'),
      mc('medium', 'How many electrons does a copper ion Cu²⁺ gain to become a neutral atom?', ['2', '1', '3', '4'], 'Look at the number of positive charges on the ion.'),
      mc('easy', 'In terms of the percentage of oxygen in a substance, what does oxidation mean?', ['An increase in the percentage of oxygen', 'A decrease in the percentage of oxygen', 'An increase in the percentage of hydrogen', 'No change in the percentage of oxygen'], 'Think of magnesium when it burns.')
    ] },
  { id: 'A15', lesson: 1, boss: true, concept: 'Big challenge: analysing reactions',
    explain: 'In Mg + Br₂ → MgBr₂, magnesium loses electrons, so it is oxidized and is the reducing agent; bromine gains them, so it is reduced and is the oxidizing agent. Silver nitrate with sodium chloride is double replacement (a white precipitate forms); with aluminum it is single replacement because aluminum is more reactive than silver. In Mg + 2HCl → MgCl₂ + H₂, magnesium is oxidized and hydrogen ions are reduced.',
    variants: [
      z(table('hard', 'In the reaction Mg + Br₂ → MgBr₂, put each description under the right substance.', ['Magnesium', 'Bromine'], [['Is oxidized', 0], ['Is reduced', 1], ['Acts as an oxidizing agent', 1], ['Acts as a reducing agent', 0]], 'The metal loses electrons and the nonmetal gains them.')),
      z(mc('hard', 'Two test tubes contain silver nitrate solution. Sodium chloride solution is added to the first, and a piece of aluminum is placed in the second. What is the type of reaction in each?', ['First: double replacement; second: single replacement', 'First: single replacement; second: double replacement', 'Both tubes: double replacement', 'First: direct combination; second: decomposition'], 'To which tube was a free element added, and to which a compound?')),
      z(mc('hard', 'Metal X reacts with dilute hydrochloric acid, but it cannot replace zinc in its salt solutions. Which metal could X be?', ['Iron', 'Magnesium', 'Copper', 'Sodium'], 'X precedes hydrogen, but it follows zinc.')),
      z(mc('hard', 'In the reaction Mg + 2HCl → MgCl₂ + H₂, what is reduced?', ['Hydrogen ions', 'Magnesium atoms', 'Chloride ions', 'Water molecules'], 'Look for the positive ion that became neutral and then left as a gas.')),
      z(match('hard', 'Dilute hydrochloric acid reacts with each substance. Match it with the type of reaction and its product.', [['Sodium carbonate', 'Double replacement, giving CO₂'], ['Magnesium', 'Single replacement, giving H₂'], ['Sodium hydroxide', 'Neutralization, giving a salt and water only']], 'Decide first: is the substance a metal, a salt or an alkali?'))
    ] },
  { id: 'A16', lesson: 1, bonus: true, concept: 'Enrichment: the aluminum oxide layer',
    explain: 'Aluminum does not react instantly with dilute hydrochloric acid because a layer of aluminum oxide Al₂O₃ coats its surface and acts as an isolating layer that prevents the acid from reaching the metal. This layer needs some time to corrode, after which effervescence appears.',
    variants: [
      mc('medium', 'Why does aluminum not react instantly with dilute hydrochloric acid?', ['An oxide layer keeps the acid away from the metal', 'It follows hydrogen in the chemical reactivity series', 'It is a nonmetal that does not react with acids', 'The dilute acid evaporates before it touches the metal'], 'Think about what coats its surface.'),
      tf('After the layer that coats aluminum corrodes, effervescence appears and hydrogen gas evolves.', true, 'Aluminum precedes hydrogen in the series.')
    ] },

  /* ---------- Lesson 2 · Combustion Reactions and Environmental Pollution (pages 15-24) ---------- */
  { id: 'B1', lesson: 2, concept: 'The combustion triangle',
    explain: 'For combustion to occur, the three elements of the combustion triangle (fire triangle) must all be present: flammable material (fuel), oxygen, and heat energy (ignition source).',
    variants: [
      multi('easy', 'Which of the following are elements of the combustion triangle?', ['Fuel', 'Oxygen', 'Heat'], ['Carbon dioxide'], 'Leave out the gas that does not support combustion.'),
      t(12, 'How many elements form the combustion triangle?', ['Three', 'Two', 'Four', 'Five'], 'Think of the number of sides it has.'),
      tf('Combustion can continue without oxygen.', false, 'Remember: what happens to a candle covered with a glass?'),
      mc('medium', 'A burning candle was covered tightly with a glass and soon went out. Which element of the combustion triangle was missing?', ['Oxygen', 'Fuel', 'Wax', 'Light'], 'The glass stops new air from entering.')
    ] },
  { id: 'B2', lesson: 2, concept: 'Ignition point and flammability',
    explain: 'The ignition point is the lowest temperature a material must reach to start catching fire and continue burning spontaneously. Flammability expresses how easily and quickly a material ignites at the surrounding temperature. Wet paper does not burn easily because water absorbs heat. Gasoline and alcohol are highly flammable materials.',
    variants: [
      term('The lowest temperature a material must reach to start catching fire and continue burning spontaneously.', 'Ignition point', ['Flammability', 'Boiling point', 'Melting point'], 'It is a value that we measure in degrees.'),
      term('It expresses how easily and quickly a material ignites at the surrounding temperature.', 'Flammability', ['Ignition point', 'Heating efficiency', 'Complete combustion'], 'This property makes gasoline more dangerous than wood.'),
      why('medium', 'Wet paper takes longer to catch fire than dry paper.', ['Because water absorbs heat', 'which delays the paper from reaching its ignition point'], ['Because water is a flammable material', 'which reduces the oxygen inside the paper'], 'What does the candle have to warm up and dry first?'),
      multi('easy', 'Which of the following are highly flammable materials?', ['Gasoline', 'Alcohol'], ['Water', 'Sand'], 'Their containers carry a warning sign with a flame on it.'),
      t(15, 'Two identical paper strips are held above a candle flame. Which one catches fire first?', ['The dry one', 'The wet one', 'Both together'], 'Which strip heats up faster?')
    ] },
  { id: 'B3', lesson: 2, concept: 'Ignition of a matchstick',
    explain: 'The matchstick head contains an oxidizing agent such as potassium chlorate, and the side of the matchbox contains red phosphorus. The heat of friction converts a tiny amount of red phosphorus into white phosphorus, which ignites spontaneously in air and makes potassium chlorate decompose into potassium chloride and oxygen, so the matchstick burns.',
    variants: [
      mc('easy', 'Which substance is found on the side of the matchbox?', ['Red phosphorus', 'Potassium chloride', 'Mercury oxide', 'Magnesium'], 'Friction changes a tiny amount of it into a white form.'),
      mc('medium', 'What is the oxidizing agent in the matchstick head?', ['Potassium chlorate', 'Glass powder', 'White phosphorus', 'Adhesive'], 'When it decomposes, it gives oxygen gas.'),
      order('medium', 'Arrange what happens when a matchstick is ignited.', ['The head rubs against the side of the matchbox', 'A little red phosphorus changes into white phosphorus', 'White phosphorus ignites spontaneously', 'Potassium chlorate decomposes and gives oxygen', 'The matchstick head and the wood burn'], 'Heat comes first, and the wood burns last.'),
      tf('White phosphorus ignites spontaneously in air.', true, 'That is why a tiny amount of it is enough to start the fire.')
    ] },
  { id: 'B4', lesson: 2, concept: 'Combustion of metals and nonmetals',
    explain: 'Combustion is a chemical reaction between a substance and oxygen that releases heat, light, or both. Most metals burn and produce basic oxides; some dissolve in water forming alkaline solutions that turn litmus blue. Most nonmetals burn and produce acidic oxides; most dissolve in water forming acids that turn litmus red.',
    variants: [
      term('A chemical reaction between a substance and oxygen that releases heat, light, or both.', 'Combustion', ['Neutralization', 'Decomposition', 'Precipitation'], 'It happens to wood, coal and candles.'),
      t(15, 'Which gas evolves when coal (carbon) glows in plenty of oxygen?', ['Carbon dioxide', 'Hydrogen', 'Sulphur dioxide', 'Nitrogen'], 'Look: C + O₂ → ?'),
      table('easy', 'Classify each oxide by its type.', ['Basic oxide', 'Acidic oxide'], [['Magnesium oxide', 0], ['Carbon dioxide', 1], ['Sulphur dioxide', 1], ['Calcium oxide', 0]], 'Is the element combined with oxygen a metal or a nonmetal?'),
      mc('medium', 'An oxide was dissolved in water and the solution turned litmus red. What do we conclude?', ['It is an oxide of a nonmetal', 'It is an oxide of magnesium', 'The solution is alkaline', 'The solution is neutral'], 'Acids turn litmus red. Which oxides form acids?'),
      mc('medium', 'What colour does litmus turn in a solution of a metal oxide dissolved in water?', ['Blue', 'Red', 'Yellow', 'White'], 'This solution is alkaline.')
    ] },
  { id: 'B5', lesson: 2, concept: 'Complete and incomplete combustion',
    explain: 'Complete combustion of hydrocarbon gases such as methane occurs in an abundant supply of oxygen, producing carbon dioxide, water vapor and a large amount of heat energy. Incomplete combustion occurs when there is not enough oxygen; it may produce carbon monoxide or soot with water vapor, and it releases less thermal energy.',
    variants: [
      mc('easy', 'When does incomplete combustion occur?', ['When there is not enough oxygen', 'When oxygen is abundant', 'When there is more water vapor', 'When there is no fuel'], 'Think of a burner whose air valve is partially closed.'),
      table('medium', 'Classify each description.', ['Complete combustion', 'Incomplete combustion'], [['Occurs in abundant oxygen', 0], ['Produces carbon monoxide', 1], ['Forms soot', 1], ['Releases more thermal energy', 0]], 'Products that are not fully burned point to a lack of oxygen.'),
      mc('easy', 'What are the products of the complete combustion of methane?', ['Carbon dioxide and water vapor', 'Carbon monoxide and hydrogen', 'Sulphur dioxide and water vapor', 'Soot and hydrogen'], 'Methane is CH₄: what does each of its two elements form with plenty of oxygen?'),
      t(15, 'Which two elements mainly make up hydrocarbons?', ['Hydrogen and carbon', 'Carbon and oxygen', 'Hydrogen and nitrogen', 'Oxygen and sulphur'], 'The name of the group itself tells you.'),
      match('medium', 'Match each gas with what it mainly consists of.', [['Natural gas', 'Methane'], ['Butagas', 'Propane and butane']], 'The butagas cylinder contains two main gases.'),
      why('medium', 'Black soot is produced when a candle burns in a small amount of oxygen.', ['Because the combustion is incomplete', 'so fine particles of unburned carbon remain'], ['Because the combustion is complete', 'so all the carbon changes into carbon dioxide'], 'What does the candle lack to burn all its carbon?')
    ] },
  { id: 'B6', lesson: 2, concept: 'Flame colour and heating efficiency',
    explain: 'A blue flame shows complete combustion: a large amount of heat, faster cooking and lower gas consumption. A yellow or orange flame shows incomplete combustion due to a lack of oxygen: it produces toxic carbon monoxide and soot that deposits on cookware, and reduces heating efficiency, so the flame openings should be cleaned or the air intake adjusted.',
    variants: [
      t(12, 'What is the colour of a gas stove flame when combustion is complete?', ['Blue', 'Yellow', 'Orange', 'Red'], 'It is the colour that keeps the bottom of the pot clean.'),
      mc('medium', 'The flame of your stove is yellow and the bottom of the pot is black. What should be done?', ['Clean the flame openings or adjust the air intake', 'Close the air intake to let less air enter', 'Open the gas valve to burn much more gas', 'Use a bigger and heavier pot'], 'The problem is a lack of oxygen.'),
      mc('easy', 'What is the black substance that deposits on cookware above a yellow flame?', ['Soot', 'Copper oxide', 'Tar', 'Silver sulphide'], 'It is a form of carbon.'),
      multi('medium', 'Which of the following are benefits of the blue flame?', ['Faster cooking', 'Lower gas consumption', 'A large amount of heat'], ['More carbon monoxide'], 'The blue flame is safer and more efficient.'),
      mc('medium', 'Two burners use butagas: the first has a blue flame and the second has a smoky yellow flame. Which one produces a gas that causes more direct harm to humans?', ['The second, because it produces carbon monoxide', 'The first, because it produces water vapor', 'The first, because its heat is greater', 'Both produce the same amount of toxic gas'], 'In which burner is the combustion incomplete?')
    ] },
  { id: 'B7', lesson: 2, concept: 'Detecting combustion products',
    explain: 'Ice helps condense the water vapor produced by combustion, and the resulting water changes anhydrous cobalt chloride paper from pale blue to pink. Clear limewater turns turbid due to its reaction with carbon dioxide gas.',
    variants: [
      match('easy', 'Match each combustion product with what is used to detect it.', [['Water vapor', 'Anhydrous cobalt chloride paper'], ['Carbon dioxide', 'Clear limewater']], 'The pale blue paper turns pink if it gets wet.'),
      t(15, 'What colour does anhydrous cobalt chloride turn in the presence of water?', ['Pink', 'Yellow', 'Green', 'Black'], 'Before water, its colour is pale blue.'),
      mc('medium', 'Why is the U-shaped tube placed in a basin containing ice?', ['To condense the water vapor', 'To freeze the carbon dioxide', 'To put out the Bunsen flame', 'To dissolve the cobalt chloride'], 'What happens to a vapor when it is cooled?'),
      mc('easy', 'Clear limewater turned turbid in the experiment. Which gas does this show?', ['Carbon dioxide', 'Oxygen', 'Hydrogen', 'Nitrogen'], 'It is also a gas that we breathe out.')
    ] },
  { id: 'B8', lesson: 2, concept: 'Properties of combustion products',
    explain: 'Carbon dioxide: colourless and odourless, does not burn or support combustion, heavier than air, forms carbonic acid. Carbon monoxide: toxic, colourless and odourless. Sulphur dioxide: colourless with a choking odour, forms sulphurous acid. Nitrogen dioxide: reddish-brown with a pungent, choking odour, forms nitrous acid and nitric acid.',
    variants: [
      match('medium', 'Match each gas with the acid it forms when it dissolves in water.', [['Carbon dioxide', 'Carbonic acid'], ['Sulphur dioxide', 'Sulphurous acid'], ['Nitrogen dioxide', 'Nitrous acid and nitric acid']], 'The name of the element appears in the name of the acid.'),
      t(15, 'Which gas is reddish-brown?', ['Nitrogen dioxide', 'Carbon monoxide', 'Carbon dioxide', 'Sulphur dioxide'], 'It has a pungent odour and comes from an impurity in fossil fuel.'),
      mc('medium', 'Burning fuel with sulphur impurities produces a gas with a choking odour that dissolves in water. What are the gas and the acid it forms?', ['Sulphur dioxide – sulphurous acid', 'Carbon dioxide – carbonic acid', 'Nitrogen dioxide – nitric acid', 'Carbon monoxide – sulphurous acid'], 'Start with the element found in the impurities.'),
      mc('medium', 'Why is carbon monoxide considered dangerous to humans?', ['It is toxic, and has no colour or odour', 'It is brown, and has a pungent odour', 'It is a solid that deposits on surfaces', 'It changes into water when it is cooled'], 'Can a person notice that it is there?'),
      tf('Carbon dioxide is heavier than air and does not support combustion.', true, 'That is why it is used to put out some fires.'),
      mc('medium', 'What happens to nitric oxide gas (NO) when it goes out into the atmosphere?', ['It reacts with oxygen, forming nitrogen dioxide', 'It reacts with oxygen, forming sulphur dioxide', 'It condenses into droplets of water', 'It stays as it is without any change'], 'The main element of the gas stays the same, and the oxygen atoms increase.')
    ] },
  { id: 'B9', lesson: 2, concept: 'Burning agricultural wastes and the black cloud',
    explain: 'Some farmers burn rice straw at the end of the harvest season (usually in October and November). The straw is piled up, so not enough oxygen passes through the piles and combustion is often incomplete. Carbon monoxide, carbon dioxide and soot are released, forming the black cloud, which reduces visibility, causes breathing difficulty and increases the cases of asthma and chest allergies.',
    variants: [
      term('Dense smoke made of gases and suspended carbon particles that forms when rice straw is burned.', 'The black cloud', ['Global warming', 'Water fog', 'Acid rain'], 'Its name tells you the colour of the smoke.'),
      t(15, 'Burning which agricultural waste causes the black cloud?', ['Rice straw', 'Orange peel', 'Palm leaves', 'Tea leaves'], 'It comes from a crop that grows in flooded fields.'),
      mc('medium', 'Why is the combustion of piles of straw often incomplete?', ['Not enough oxygen passes through the piles', 'Straw is a material that does not catch fire', 'The temperature in the fields is too low', 'There is too much oxygen inside the piles'], 'Can air reach the inside of a packed pile?'),
      multi('easy', 'Which of the following are effects of the black cloud?', ['Reduced visibility', 'Breathing difficulty', 'More cases of asthma'], ['Cleaner air'], 'Think about what dense smoke does to the eyes and lungs.')
    ] },
  { id: 'B10', lesson: 2, concept: 'Car exhaust and the catalytic converter',
    explain: 'Burning fuel in a car engine produces a mixture of emissions known as exhaust, which contains carbon monoxide, carbon dioxide, soot and nitrogen oxides. Pollution is reduced by regular engine maintenance, cleaner fuels such as natural gas or electric cars, and eco-friendly public transportation. The catalytic converter has catalysts that speed up redox reactions, converting toxic gases into safer substances such as carbon dioxide and nitrogen.',
    variants: [
      multi('easy', 'Which of the following reduce the air pollution caused by cars?', ['Regular engine maintenance', 'Using public transportation', 'Switching to electric cars'], ['Removing the catalytic converter'], 'Look for what makes the exhaust less, or less harmful.'),
      mc('medium', 'Why do harmful gases in car exhaust increase when the engine is not properly maintained?', ['The fuel does not burn completely', 'The amount of fuel in the engine decreases', 'Water vapor condenses inside the engine', 'The oxygen inside the engine increases'], 'Low engine efficiency affects combustion.'),
      term('Substances that increase the rate of a chemical reaction without being changed.', 'Catalysts', ['Oxidizing agents', 'Reducing agents', 'Flammable materials'], 'A device in the exhaust system of the car depends on them.'),
      mc('medium', 'Into what does the catalytic converter change carbon monoxide and nitrogen oxides?', ['Carbon dioxide and nitrogen', 'Soot and water vapor', 'Sulphur dioxide and hydrogen', 'Carbonic acid and ammonia'], 'Two safer substances that are found in the air.'),
      t(15, 'What do we call the mixture of emissions that comes out of a car engine?', ['Exhaust', 'Tar', 'Precipitate', 'Fuel'], 'It comes out of a pipe at the back of the car.')
    ] },
  { id: 'B11', lesson: 2, concept: 'Combustion in industry and acid gas scrubbers',
    explain: 'Combustion is a main source of energy in heavy industries and power plants. Pollution is reduced by using natural gas, installing filters in chimneys, and using renewable energy. Natural gas is less harmful than coal: its carbon dioxide emissions are low, and its emissions of sulphur oxides and carbon particles are very low. Acid gas scrubbers pass acidic gases through a spray of alkaline solutions, so neutralization reactions occur.',
    variants: [
      mc('easy', 'Why is natural gas preferred to coal as a fuel?', ['Its harmful emissions are lower', 'Its colour is black like coal', 'It produces more carbon particles', 'It burns without any oxygen'], 'Compare them in sulphur oxides and carbon particles.'),
      mc('medium', 'Which type of reaction occurs inside acid gas scrubbers?', ['Neutralization', 'Decomposition', 'Direct combination', 'Combustion'], 'An acidic gas meets a spray of an alkaline solution.'),
      table('medium', 'Classify each description.', ['Catalytic converter', 'Acid gas scrubber'], [['Found in the exhaust system of a car', 0], ['Used in factory chimneys', 1], ['Depends on catalysts', 0], ['Uses a spray of alkaline solutions', 1], ['Treats sulphur dioxide', 1], ['Treats carbon monoxide', 0]], 'One is for cars and the other is for factories.'),
      multi('easy', 'Which of the following are renewable energy sources used to generate electricity?', ['Solar energy', 'Wind energy'], ['Coal', 'Natural gas'], 'These sources do not run out, and we do not burn them.'),
      tf('Installing filters in factory chimneys reduces pollution.', true, 'Filters purify the gases before they leave.')
    ] },
  { id: 'B12', lesson: 2, boss: true, concept: 'Big challenge: working with combustion equations',
    explain: 'From the equations CH₄ + 2O₂ → CO₂ + 2H₂O, 2CH₄ + 3O₂ → 2CO + 4H₂O and CH₄ + O₂ → C + 2H₂O: two methane molecules need 4 oxygen molecules for complete combustion, 3 to form carbon monoxide, and 2 to form soot. The total mass of the products equals the total mass of the reactants (the law of conservation of matter).',
    variants: [
      z(mc('hard', 'How many oxygen molecules are needed for the complete combustion of 4 methane molecules?', ['8', '4', '6', '2'], 'In complete combustion, each methane molecule needs two oxygen molecules.')),
      z(match('hard', 'Two methane molecules burn. Match the carbon product with the number of oxygen molecules needed.', [['Carbon dioxide', '4 molecules'], ['Carbon monoxide', '3 molecules'], ['Soot', '2 molecules']], 'The less oxygen there is, the less complete the combustion.')),
      z(mc('hard', 'Which balanced equation represents the incomplete combustion of methane producing carbon monoxide?', ['2CH₄ + 3O₂ → 2CO + 4H₂O', 'CH₄ + 2O₂ → CO₂ + 2H₂O', 'CH₄ + O₂ → C + 2H₂O', 'CH₄ + O₂ → CO + 2H₂O'], 'Check the product first, then count the oxygen atoms on both sides.')),
      z(mc('hard', 'Two equal masses of methane burn: the first in abundant oxygen and the second in a small amount of oxygen. Which statement is correct?', ['The first releases more thermal energy', 'The second releases more thermal energy', 'Both release the same amount of energy', 'Neither of them releases any energy'], 'Which combustion is complete?')),
      z(mc('hard', 'In a combustion reaction inside a closed container, the mass of the reactants was 80 g. What is the mass of the products?', ['80 g', 'Less than 80 g', 'More than 80 g', 'Zero'], 'Remember the law of conservation of matter.'))
    ] },

  /* ---------- Lesson 3 · Smoking and Its Hazards (pages 25-33) ---------- */
  { id: 'C1', lesson: 3, concept: 'The tobacco plant and observing its combustion products',
    explain: 'The tobacco plant grows mainly in warm regions, particularly tropical regions. It has a thick, upright stem, large green leaves and tubular-shaped flowers. When cigarette smoke passes through white cotton, the colour of the cotton changes to dark or brown as some combustion products deposit among its fibers.',
    variants: [
      mc('easy', 'Researchers passed cigarette smoke through a piece of white cotton. What was observed?', ['The cotton turned dark or brown', 'The cotton stayed white', 'The cotton turned blue', 'The cotton dissolved'], 'Combustion products deposit among the fibers.'),
      t(15, 'In which regions does the tobacco plant mainly grow?', ['Warm regions', 'Polar regions', 'Snowy mountain tops', 'The sea floor'], 'It grows particularly in the tropics.'),
      mc('medium', 'What does the change in the colour of the cotton show after smoke passes through it?', ['Some combustion products deposited in it', 'Smoke is nothing but water vapor', 'Cotton is a highly flammable material', 'Smoke is free of any harmful substance'], 'Think about what also happens inside the lungs.')
    ] },
  { id: 'C2', lesson: 3, concept: 'Nicotine and the gases from burning tobacco',
    explain: 'Nicotine is a natural organic compound that contains carbon, hydrogen and nitrogen and has an alkaline effect. The heat of the cigarette vaporizes it and the smoker inhales it. The gases released include toxic gases such as carbon monoxide and hydrogen cyanide, and gases that irritate the respiratory system such as nitrogen oxides and ammonia.',
    variants: [
      multi('medium', 'Which elements does nicotine contain in its chemical structure?', ['Carbon', 'Hydrogen', 'Nitrogen'], ['Lead'], 'Nicotine is an organic compound, not a metal.'),
      table('medium', 'Classify the gases released by burning tobacco.', ['Toxic gas', 'Irritates the respiratory system'], [['Carbon monoxide', 0], ['Hydrogen cyanide', 0], ['Ammonia', 1], ['Nitrogen oxides', 1]], 'One of the irritating gases has a pungent smell and is found in some cleaning products.'),
      t(15, 'Which substance causes addiction to cigarette smoking?', ['Nicotine', 'Water vapor', 'Oxygen', 'Ash'], 'It quickly reaches the brain.'),
      mc('easy', 'What effect does nicotine have: acidic, alkaline or neutral?', ['Alkaline', 'Strongly acidic', 'Neutral', 'Weakly acidic'], 'It is not an acid, and it is not like pure water.')
    ] },
  { id: 'C3', lesson: 3, concept: 'Tar, mineral elements and radioactive elements',
    explain: 'When the carbohydrates and proteins in tobacco burn, they produce carbon monoxide and tar, a viscous liquid made up of a mixture of combustion products. Tobacco contains mineral elements such as potassium, magnesium and calcium, toxic heavy elements such as cadmium, lead and arsenic, and radioactive elements such as polonium-210.',
    variants: [
      term('A viscous liquid made up of a mixture of the combustion products of sugars, plant proteins and fibers.', 'Tar', ['Nicotine', 'Ash', 'Soot'], 'It is dark and sticky, and deposits on the walls of the alveoli.'),
      t(15, 'Which of these is a radioactive element found in tobacco?', ['Polonium', 'Calcium', 'Potassium', 'Magnesium'], 'The number 210 is written with its name.'),
      multi('medium', 'Which of the following are toxic heavy elements found in tobacco?', ['Cadmium', 'Lead', 'Arsenic'], ['Calcium'], 'Leave out the element that our bones need.'),
      order('medium', 'Arrange the stages that radioactive elements pass through during smoking.', ['They vaporize when tobacco ignites and adhere to tar', 'They enter the lungs and deposit in the bronchi branches', 'They accumulate and damage the DNA in lung cells', 'The risk of cancerous tumors increases'], 'Volatilization, then inhalation, then accumulation.'),
      mc('medium', 'What gives cigarette ash its white or gray colour?', ['Nonvolatile minerals such as calcium and potassium', 'Radioactive elements such as polonium-210', 'Nicotine that vaporized from the leaves', 'Carbon monoxide gas in the smoke'], 'Ash is what remains and does not vaporize.')
    ] },
  { id: 'C4', lesson: 3, concept: 'Effect of smoking on the respiratory system',
    explain: 'The lungs change from pink to a dark or black colour due to the deposition of tar. They lose their elasticity and their capacity decreases, so smokers suffer from shortness of breath and continuous coughing, and the risk of lung cancer increases. In emphysema, the walls of the alveoli rupture and change into large cavities, so the surface area for gas exchange decreases.',
    variants: [
      mc('easy', 'Why do a smoker’s lungs turn dark?', ['Tar and fine chemical particles deposit in them', 'The amount of oxygen in the blood increases', 'Water vapor condenses and collects in them', 'The number of alveoli in them increases'], 'A dark, sticky substance collects inside the tissues.'),
      term('A disease in which the walls of the alveoli rupture and change into large, sagging cavities.', 'Emphysema', ['Asthma', 'Atherosclerosis', 'Influenza'], 'The patient suffers from severe, chronic difficulty breathing.'),
      mc('medium', 'What happens to the surface area available for gas exchange when the walls of the alveoli rupture?', ['It decreases greatly', 'It increases greatly', 'It does not change', 'It doubles, then stays fixed'], 'Many small sacs became a few large cavities.'),
      multi('medium', 'Which properties of the alveoli help gas exchange?', ['Small', 'Thin-walled', 'Numerous'], ['Thick-walled'], 'Gases cross the wall between the lung and the blood.'),
      order('medium', 'Arrange the stages in which emphysema develops.', ['Smoke is inhaled', 'Tar deposits on the walls of the alveoli', 'Lung tissue loses its elasticity', 'The walls of the alveoli rupture', 'Less oxygen reaches the blood'], 'It starts with smoke and ends with an effect on the blood.'),
      tf('Over time, the capacity of a smoker’s lungs increases.', false, 'The lungs lose their elasticity.')
    ] },
  { id: 'C5', lesson: 3, concept: 'Effect of smoking on the heart and circulatory system',
    explain: 'Carbon monoxide binds to blood hemoglobin much faster than oxygen does, reducing the amount of oxygen carried in the blood. Nicotine increases heart rate, raises blood pressure and constricts blood vessels, which increases the risk of heart disease and atherosclerosis.',
    variants: [
      mc('easy', 'Which gas, if inhaled, reduces the blood’s ability to carry oxygen?', ['Carbon monoxide', 'Carbon dioxide', 'Nitrogen', 'Water vapor'], 'It binds to hemoglobin very fast.'),
      multi('medium', 'Which of the following does nicotine cause?', ['Increased heart rate', 'Raised blood pressure', 'Constricted blood vessels'], ['Wider arteries'], 'Think of the weak flow through a smoker’s artery.'),
      why('medium', 'The amount of oxygen carried in a smoker’s blood is reduced.', ['Because carbon monoxide binds to hemoglobin', 'much faster than oxygen does'], ['Because nicotine changes oxygen into tar', 'much more slowly than oxygen does'], 'What competes with oxygen for its place in the blood?'),
      t(15, 'How is the blood flow in a smoker’s constricted artery?', ['Weak', 'Normal', 'Stronger than normal'], 'The passage is narrower.')
    ] },
  { id: 'C6', lesson: 3, concept: 'Effect of smoking on the rest of the body, and addiction',
    explain: 'Nicotine may increase anxiety and cause sleep and vision disorders, and may negatively affect brain function and concentration, especially in adolescents. Smoking weakens the immune system, and its effects appear in pale skin and hair loss. Nicotine quickly reaches the brain and causes a temporary feeling of well-being that fades quickly, so smoking is repeated until it becomes an addiction.',
    variants: [
      match('medium', 'Match each body system with the effect of smoking on it.', [['Nervous system', 'Sleep disorders and more anxiety'], ['Circulatory system', 'Constricted blood vessels'], ['Respiratory system', 'Continuous coughing and shortness of breath'], ['Immune system', 'Weaker defence against diseases']], 'Start with the system that includes the brain.'),
      order('medium', 'Arrange the steps that turn smoking into an addiction.', ['Nicotine quickly reaches the brain', 'The smoker has a temporary feeling of well-being', 'The effect fades quickly', 'Smoking is repeated', 'It becomes a habit that is difficult to quit'], 'The temporary good feeling is the trap.'),
      tf('The feeling of well-being caused by nicotine is temporary and fades quickly.', true, 'Why does the smoker smoke again?'),
      multi('easy', 'Which of the following are effects of smoking on general appearance?', ['Pale skin', 'Hair loss'], ['Stronger hair', 'Fresh skin'], 'Smoking does not improve how a person looks.')
    ] },
  { id: 'C7', lesson: 3, concept: 'Environmental damage caused by smoking',
    explain: 'Smoking pollutes the air by releasing carbon dioxide, which contributes to global warming. It pollutes water and soil through cigarette butts, which contain harmful chemicals that leach into them and affect living organisms.',
    variants: [
      mc('easy', 'How do cigarette butts pollute water and soil?', ['Harmful chemicals leach out of them', 'They make the soil more fertile', 'They purify the water of rivers', 'They change into oxygen gas'], 'What is left of the tobacco and the filter is not free of toxins.'),
      term('An increase in Earth’s temperature due to a rise in the proportion of certain gases in the atmosphere.', 'Global warming', ['The black cloud', 'Emphysema', 'Complete combustion'], 'Carbon dioxide contributes to it.'),
      t(15, 'Which gas released by smoking contributes to global warming?', ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], 'It is also produced by burning coal.'),
      tf('The harm of smoking is limited to the smoker and does not reach the environment.', false, 'Think of air, water and soil.')
    ] },
  { id: 'C8', lesson: 3, concept: 'Types of smoking: traditional smoking and vaping',
    explain: 'Traditional smoking relies on burning tobacco leaves in cigarettes. Vaping (e-smoking) relies on heating a nicotine-containing liquid with an electronic device. The belief that vaping is less harmful is a misconception: both cause severe, direct damage to the lungs and heart, and the high nicotine concentration in vaping causes rapid addiction.',
    variants: [
      table('easy', 'Classify each description.', ['Traditional smoking', 'Vaping'], [['Burning tobacco leaves', 0], ['Heating a liquid that contains nicotine', 1], ['Produces smoke from a cigarette', 0], ['Produces aerosol (vapor) from a device', 1]], 'One of them is based on combustion and the other on heating.'),
      tf('Vaping is safe and does not cause addiction.', false, 'The liquid used contains nicotine.'),
      why('medium', 'Vaping is not less harmful than traditional smoking.', ['Because it causes severe damage to the lungs and heart', 'and its high nicotine concentration causes rapid addiction'], ['Because it relies on burning tobacco leaves', 'and its high oxygen concentration speeds up breathing'], 'State its effect on the organs, then the effect of the substance in the liquid.'),
      mc('easy', 'What does vaping rely on?', ['Heating a liquid that contains nicotine', 'Burning the dried leaves of tobacco', 'Cooling some carbon dioxide gas', 'Boiling some pure drinking water'], 'It uses an electronic device, not paper.')
    ] },
  { id: 'C9', lesson: 3, concept: 'Active smoking, passive smoking and prevention',
    explain: 'Active smoking occurs when a smoker deliberately inhales smoke or aerosol into the lungs. Passive smoking occurs when non-smokers inhale smoke exhaled by a smoker or released from the burning tip of a cigarette; this smoke has higher concentrations of toxic gases because it has not passed through the filter. Prevention: refuse, choose positive friends, do beneficial activities, avoid smoking areas and ask for help.',
    variants: [
      term('It occurs when non-smokers inhale smoke exhaled by a smoker or released from the burning tip of a cigarette.', 'Passive smoking', ['Active smoking', 'Vaping', 'Traditional smoking'], 'The person is harmed without choosing it.'),
      mc('medium', 'Why does the smoke released from the burning tip of a cigarette contain higher concentrations of toxic gases?', ['It has not passed through the filter', 'It is colder than the air around it', 'It is made only of water vapor', 'It has passed through the smoker’s lungs'], 'Compare it with the smoke the smoker inhales from the other end.'),
      table('easy', 'Classify each situation.', ['Active smoking', 'Passive smoking'], [['A person smokes a cigarette', 0], ['A child sits next to his father who is smoking', 1], ['A person uses a vape', 0], ['A passenger rides in a car whose driver is smoking', 1]], 'Ask: did the person inhale the smoke deliberately?'),
      multi('easy', 'Which of the following are ways to prevent smoking?', ['Saying "No" to anyone who offers it', 'Doing exercise and hobbies', 'Choosing positive friends'], ['Sitting in smoking areas'], 'Look for healthy behaviors.'),
      mc('easy', 'You feel pressured by classmates to try smoking. What is the right thing to do?', ['Talk to a parent or a teacher', 'Try it just one time', 'Try vaping instead of it', 'Hide it from everyone'], 'Ask for help from someone you trust.')
    ] },
  { id: 'C10', lesson: 3, boss: true, concept: 'Big challenge: analysing the hazards of smoking',
    explain: 'The toxic, colourless, odourless gas produced by smoking is carbon monoxide, and the dark, sticky substance is tar. Two causes together reduce the oxygen in the blood: carbon monoxide binds to hemoglobin, and damaged alveoli reduce the surface area for gas exchange. The burning of a cigarette is incomplete combustion.',
    variants: [
      z(mc('hard', 'Tobacco smoking produces a toxic, colourless, odourless gas (X) and a dark, sticky substance (Y). What do (X) and (Y) represent, respectively?', ['Carbon monoxide / tar', 'Carbon dioxide / nicotine', 'Carbon monoxide / lead', 'Carbon dioxide / lead'], 'The first comes from incomplete combustion, and the second deposits in the lungs.')),
      z(mc('hard', 'Which evidence shows that the burning of a cigarette is incomplete combustion?', ['Carbon monoxide is among the products', 'Water vapor is among the products', 'The temperature of the cigarette rises', 'White ash remains after burning'], 'Go back to lesson two: which product points to a lack of oxygen?')),
      z(multi('hard', 'Which two causes explain the lack of oxygen in the blood of a smoker with emphysema?', ['Carbon monoxide binds to hemoglobin', 'The surface area for gas exchange decreases'], ['The number of alveoli increases', 'The blood vessels become wider'], 'One cause is in the blood and one is in the lungs.')),
      z(mc('hard', 'Situation (A): a person smokes a cigarette. (B): a non-smoker sits next to a smoker. (C): a person uses a vape. What do the three situations have in common?', ['Each person inhales harmful substances', 'Each person has chosen to smoke', 'Tobacco leaves are burned in all of them', 'The harm is limited to the smoker'], 'Look for something that is true for all three people.'))
    ] }
];

/* The same generated pictures as the Arabic file (science/assets/p3r_*.webp). The label never states the answer. */
const SCENE = {
  wool: ['Pot-cleaning wire glowing in metal tongs above a flame', 'p3r_wool'], mg: ['A metal ribbon in tongs above a flame giving off intense light', 'p3r_mg'],
  powder: ['A test tube with a red powder above a flame', 'p3r_redpowder'], nabowl: ['A small piece of metal on the surface of water in a glass trough', 'p3r_nabowl'],
  najar: ['Pieces of metal kept in a liquid inside a closed jar', 'p3r_najar'], silver: ['A silver spoon and fork with black stains', 'p3r_silver'],
  pipe: ['An old water pipe with a hard white layer inside', 'p3r_pipe'], candle: ['A burning candle under a glass cover', 'p3r_candlejar'],
  papers: ['A candle between two pieces of paper, one of them in water', 'p3r_papers'], match: ['A matchstick beside its box', 'p3r_match'], coal: ['A glowing piece of coal inside a glass jar', 'p3r_coaljar'],
  straw: ['Burning piles in a field with smoke rising from them', 'p3r_straw'], exhaust: ['Smoke coming out of a pipe at the back of a car', 'p3r_exhaust'], conv: ['A metal car device cut open to show what is inside', 'p3r_converter'],
  factory: ['A factory with three chimneys giving off smoke', 'p3r_factory'], leaves: ['Plant leaves hung up to dry', 'p3r_leaves'], ash: ['A glass dish with ash in it', 'p3r_ash'],
  lungs: ['Two models of lungs with different colours', 'p3r_lungs'], blood: ['Blood cells inside a blood vessel', 'p3r_blood'], heart: ['A model of the human heart beside a stethoscope', 'p3r_heart'],
  butts: ['Cigarette remains on a beach', 'p3r_butts'], vape: ['A thin electronic device giving off white aerosol', 'p3r_vape'], passive: ['A boy covering his nose in a smoky room', 'p3r_passive']
};
const ADD = {
  A2: { 3: 'wool' }, A3: { 4: 'mg' }, A4: { 2: 'powder' }, A9: { 1: 'nabowl', 2: 'najar' }, A10: { 4: 'silver' }, A13: { 6: 'pipe' },
  B1: { 4: 'candle' }, B2: { 5: 'papers' }, B3: { 1: 'match', 2: 'match' }, B4: { 2: 'coal' }, B9: { 3: 'straw' }, B10: { 2: 'exhaust', 4: 'conv', 5: 'exhaust' }, B11: { 5: 'factory' },
  C2: { 3: 'leaves' }, C3: { 5: 'ash' }, C4: { 1: 'lungs', 6: 'lungs' }, C5: { 1: 'blood', 2: 'heart' }, C7: { 1: 'butts' }, C8: { 2: 'vape', 4: 'vape' }, C9: { 1: 'passive' }
};
window.IDEAS.forEach(idea => Object.entries(ADD[idea.id] || {}).forEach(([n, k]) => {
  const v = idea.variants[n - 1];
  Object.assign(v, { fig: 'p3Photo', pic: { src: [SCENE[k][1]], label: SCENE[k][0] } });
}));
})();
