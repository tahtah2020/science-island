/* Prep 3 Science (Languages) · Unit 3: Variation of Traits in Living Organisms
   From the ministry's English book "Discover and Learn" 2026/2027, first term (pages 64-83): activities, "Based on the above, we conclude that",
   "Check Your Understanding", Medical, Community, Environmental and Technological Applications, and the assessments of the two lessons.
   Lessons: 1 Heredity and Variation of Traits (pp. 65-74) · 2 Natural Selection and Artificial Selection (pp. 75-83)
   Ideas: G = lesson 1, H = lesson 2. Same ids, phrasings and answer order as questions_p3u3_ar.js; the wording follows the English book.
   Hard questions only in the Boss ideas (G22, H17). H18 is bonus (lichens, Life Application p. 80).
   Different from the Arabic file, because the English book is different:
   - G20 (p. 73): the English book does not say that galactose is part of milk sugar, so G20.3 gives the symptoms it prints and G20's hints do not mention milk.
   - H3 (p. 77): the English names of the four phases are lag, exponential growth, slow down and stationary.
   - H14.5 (p. 81): "cattle with higher meat production", not only males.
   Review notes (answers worked out from the book's text, not printed word for word):
   - Activity 3 p. 72 (healthy non-carrier 25%, carrier 50%, affected 25%): counted from Figure (11).
   - "Check Your Understanding" pp. 70, 72 and the assessment p. 74 (25% green, Aa with aa, HhBb with hhbb): worked out with a Punnett square as the lesson explains.
   - The cases of Figure (4) p. 78: wheat and pollution are environmental; the inherited disease and the strong beak are genetic.
   - Fast and slow rabbits p. 80: subtraction of the book's numbers. Stage XY grows faster (p. 83 question 5): from the phases of the growth curve p. 77.
   Not asked: the research activity and the issue for discussion (p. 82) as open tasks, drawing diagrams, the dates of Mendel's life,
   the general "Cross-Cutting Concepts" sentences. The term review is not added before it is approved for all four units. */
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

window.CHAPTER = { id: 'p3-lang-u3', title: 'Variation of Traits in Living Organisms', grade: 'Prep 3', track: 'Languages' };
/* Drawn in code (science/p3_art.js, p3Gen): pic = { kind, … }. The label never states the answer. */
const F = (pic, v, label) => Object.assign(v, { fig: 'p3Gen', pic: Object.assign({ label }, pic) });
const sq = (top, side, cells) => ({ kind: 'punnett', top, side, cells });

window.IDEAS = [
  /* ---------- Lesson 1 · Heredity and Variation of Traits (pages 65-74) ---------- */
  { id: 'G1', lesson: 1, concept: 'Genetics and the genetic material (DNA)',
    explain: 'Genetics is the science that studies how genetic information is passed down from parents to their offspring. This information is stored in human cells as a chemical substance called genetic material or deoxyribonucleic acid (DNA).',
    variants: [
      term('The science that studies how genetic information is passed down from parents to their offspring.', 'Genetics', ['Ecology', 'Microbiology', 'Anatomy'], 'It explains why family members are similar in some traits and differ in others.'),
      t(14, 'In what form is genetic information stored in human cells?', ['A chemical substance', 'Electrical energy', 'A blood fluid', 'A bone tissue'], 'Think about what the letters DNA stand for: it is an acid.'),
      mc('easy', 'What is the other name of the genetic material?', ['Deoxyribonucleic acid', 'Centromere', 'Haemoglobin', 'Galactose'], 'Its symbol is DNA.'),
      F({ kind: 'cellDna', mark: 'nucleus' }, mc('easy', 'Which part of the cell contains the genetic material? Look at the part with the question mark.', ['The nucleus', 'The cell membrane', 'The cytoplasm', 'The cell wall'], 'It is a round part inside the cell, and it holds the chromosomes.'), 'A cell with a round part inside it marked with a question mark'),
      tf('Members of the same family may share some inherited traits and differ in others.', true, 'Remember the family photo at the start of the lesson.')
    ] },
  { id: 'G2', lesson: 1, concept: 'Chromosome and gene',
    explain: 'The DNA molecule is extremely long, so it coils around molecules of protein to form thread-like structures called chromosomes. A gene is a segment of genetic material that carries the genetic information responsible for a specific inherited trait, such as eye colour.',
    variants: [
      term('A segment of genetic material that carries the information responsible for a specific inherited trait.', 'Gene', ['Chromosome', 'Nucleus', 'Protein'], 'The genetic material of each chromosome is divided into many of them.'),
      term('Thread-like structures formed when DNA coils around molecules of protein.', 'Chromosomes', ['Gametes', 'Genes', 'Alleles'], 'They are found in the nucleus, and in the drawing each one looks like the letter X.'),
      F({ kind: 'cellDna', mark: 'gene' }, mc('easy', 'What is the name of the segment marked with a question mark on the DNA strand?', ['Gene', 'Centromere', 'Nucleus', 'Gamete'], 'One segment is responsible for one specific trait.'), 'A DNA strand with one segment marked with a question mark'),
      F({ kind: 'cellDna', mark: 'chrom' }, t(15, 'Which structure is marked with a question mark?', ['Chromosome', 'Gene', 'Nucleus', 'Ovum'], 'It is made of DNA coiled around protein.'), 'A cell, then a nucleus, then an X-shaped structure marked with a question mark'),
      mc('medium', 'Why does the DNA molecule coil around molecules of protein?', ['Because it is extremely long', 'Because it is extremely short', 'Because it dissolves in water', 'Because it is outside the cell'], 'How would you fit a thread into a tiny box?'),
      order('medium', 'Arrange from the largest to the smallest.', ['Cell', 'Nucleus', 'Chromosome', 'Gene'], 'Each structure is found inside the one before it.')
    ] },
  { id: 'G3', lesson: 1, concept: 'Gametes and meiosis',
    explain: 'Inherited traits are passed down from parents to their offspring through genes carried by gametes. Parents produce gametes (sperm in the male and ovum in the female) in their gonads through meiosis, and each gamete contains only half of the genetic material.',
    variants: [
      mc('easy', 'What carries the genes from parents to their offspring?', ['Gametes', 'Skin cells', 'Blood cells', 'Muscles'], 'Sperm and ovum are two examples.'),
      t(14, 'Through which type of division are gametes produced?', ['Meiosis', 'Mitosis', 'Binary fission'], 'After this division, a cell has only half of the genetic material.'),
      t(14, 'Where are gametes produced?', ['In the gonads', 'In the kidneys', 'In the stomach', 'In the lungs'], 'They are the organs of reproduction.'),
      match('easy', 'Match each parent with the gamete it produces.', [['Father', 'Sperm'], ['Mother', 'Ovum']], 'One of them is the male gamete and the other is the female gamete.'),
      fill('easy', 'Each gamete contains ___ of the genetic material.', ['half', 'all', 'double', 'a quarter'], 'When two gametes fuse, the genetic material becomes complete.'),
      tf('One gamete carries two copies of each gene.', false, 'Remember that a gamete is produced through meiosis.')
    ] },
  { id: 'G4', lesson: 1, concept: 'Fertilization and the two copies of a gene',
    explain: 'During fertilization, the nucleus of the male gamete from the father fuses with the nucleus of the female gamete from the mother, resulting in a new individual that carries two copies of each gene for each genetic trait.',
    variants: [
      term('The fusion of the nucleus of the male gamete with the nucleus of the female gamete.', 'Fertilization', ['Adaptation', 'Meiosis', 'Exponential growth'], 'After it, a new individual begins to form.'),
      t(14, 'How many copies of each gene does the new individual carry?', ['Two copies', 'One copy', 'Four copies', 'No copies'], 'Count the copies that come from each parent.'),
      mc('easy', 'Where does a child get the two copies of a gene from?', ['One from the father and one from the mother', 'Both of the copies come from the father', 'Both of the copies come from the mother', 'Both come from the environment around it'], 'Think about whose gametes take part in fertilization.'),
      order('medium', 'Arrange the steps of passing traits from parents to their offspring.', ['Meiosis takes place in the gonads', 'Gametes are produced', 'The nuclei of the two gametes fuse', 'An individual with two copies of each gene is formed'], 'Begin with what happens in the bodies of the parents.'),
      why('medium', 'An individual carries two copies of each gene.', ['Because each gamete', 'carries one copy', 'and during fertilization', 'the two copies come together'], ['the two copies disappear'], 'Think about the number of copies in a gamete, then about what happens when two gametes fuse.')
    ] },
  { id: 'G5', lesson: 1, concept: 'Inheritance of eye colour',
    explain: 'If the two gene copies are both for brown eyes, the eyes are brown, and if both are for blue eyes, the eyes are blue. If the two copies are different, the eyes are brown, because the brown copy of the gene is dominant over the blue copy.',
    variants: [
      F({ kind: 'eyes', a: 'brown', b: 'brown' }, t(16, 'An individual inherited these two copies of the eye-colour gene. What colour are the eyes?', ['Brown', 'Blue', 'Green'], 'The two copies are identical.'), 'A brown copy from the father and a brown copy from the mother'),
      F({ kind: 'eyes', a: 'brown', b: 'blue' }, mc('easy', 'An individual inherited these two copies of the eye-colour gene. What colour are the eyes?', ['Brown', 'Blue', 'Green', 'One brown and one blue'], 'One of the two copies is dominant over the other.'), 'A brown copy from the father and a blue copy from the mother'),
      F({ kind: 'eyes', a: 'blue', b: 'blue' }, mc('easy', 'An individual inherited these two copies of the eye-colour gene. What colour are the eyes?', ['Blue', 'Brown', 'Green', 'Black'], 'There is no dominant copy here.'), 'A blue copy from the father and a blue copy from the mother'),
      table('medium', 'What is the eye colour in each case?', ['Brown', 'Blue'], [['Brown from the father + brown from the mother', 0], ['Blue from the father + brown from the mother', 0], ['Brown from the father + blue from the mother', 0], ['Blue from the father + blue from the mother', 1]], 'One dominant copy is enough for its trait to appear.'),
      tf('If the two copies of the eye-colour gene are different (brown and blue), the eyes are blue.', false, 'Look for the dominant copy.')
    ] },
  { id: 'G6', lesson: 1, concept: 'The allele',
    explain: 'Each copy of the same gene is called an allele. A gene may have more than one allele, such as the eye-colour alleles (brown, blue and green). For each inherited trait, an individual usually receives two alleles: one from the father and one from the mother.',
    variants: [
      term('Each copy of the same gene.', 'Allele', ['Gamete', 'Chromosome', 'Centromere'], 'For eye colour there is more than one: brown, blue and green.'),
      t(14, 'How many alleles does an individual usually receive for each inherited trait?', ['Two alleles', 'One allele', 'Three alleles', 'Four alleles'], 'Think about the number of parents.'),
      multi('easy', 'Which of the following are eye-colour alleles?', ['Brown', 'Blue', 'Green'], ['Round'], 'Leave out the word that does not describe a colour.'),
      mc('medium', 'What does the existence of different copies of the same gene lead to?', ['Variation in how the trait appears', 'Complete disappearance of the trait', 'Similarity among all individuals', 'A stop in the production of gametes'], 'Think about the different hair colours of people.'),
      tf('A gene always has only one allele.', false, 'Remember the hair colours: black, brown, red and blond.')
    ] },
  { id: 'G7', lesson: 1, concept: 'Dominant allele, recessive allele and complete dominance',
    explain: 'If an individual has two different alleles, the allele that is expressed in the phenotype is called the dominant allele, while the allele that is completely masked is called the recessive allele. When the dominant trait appears and completely masks the contrasting trait, this is the principle of complete dominance.',
    variants: [
      term('The allele that is expressed in the phenotype when the two alleles are different.', 'Dominant allele', ['Recessive allele', 'Phenotype', 'Gamete'], 'The allele for brown eyes is an example.'),
      term('The allele that is completely masked when a different allele is present.', 'Recessive allele', ['Dominant allele', 'Genotype', 'Chromosome'], 'The allele for blue eyes is an example.'),
      mc('easy', 'The dominant trait appears and completely masks the contrasting trait. What is this known as?', ['Principle of complete dominance', 'Law of Independent Assortment', 'Process of natural selection', 'Genetic diversity in humans'], 'One trait takes full control over the other one.'),
      mc('medium', 'What happens when a dominant allele and a recessive allele are found together in one individual?', ['The dominant one is expressed and the recessive one is masked', 'The recessive one is expressed and the dominant one is masked', 'Both of the alleles are clearly expressed in the phenotype', 'Both of the alleles are completely masked in the phenotype'], 'Remember the individual who inherited a brown copy and a blue copy.'),
      tf('A recessive trait appears in an individual who has a dominant allele for it.', false, 'When is the recessive allele masked?')
    ] },
  { id: 'G8', lesson: 1, concept: 'Phenotype and genotype',
    explain: 'The phenotype is the inherited trait that appears in an individual and can be observed. The genotype is the genetic makeup of an individual, i.e. the types of alleles he or she carries. Two individuals may have the same phenotype but differ in their genotype.',
    variants: [
      term('The inherited trait that appears in an individual and can be observed.', 'Phenotype', ['Genotype', 'Recessive allele', 'Gamete'], 'You know it just by looking at the individual.'),
      term('The genetic makeup of an individual, i.e. the types of alleles he or she carries.', 'Genotype', ['Phenotype', 'Genetic diversity', 'Fertilization'], 'We write it as two letters, such as Bb.'),
      table('easy', 'Classify each of the following.', ['Phenotype', 'Genotype'], [['Brown eyes', 0], ['Bb', 1], ['Green seeds', 0], ['yy', 1]], 'One is what you see; the other is what we write in letters.'),
      mc('medium', 'Two individuals have brown eyes: the first is BB and the second is Bb. In what do they differ?', ['In their genotype only', 'In their phenotype only', 'In both of them together', 'They do not differ at all'], 'Compare what you see, then compare the letters.'),
      tf('Any two individuals with the same phenotype must have the same genotype.', false, 'Remember two people with brown eyes: BB and Bb.')
    ] },
  { id: 'G9', lesson: 1, concept: 'Homozygous, heterozygous and the allele symbols',
    explain: 'The dominant allele is represented by a capital letter and the recessive allele by the corresponding small letter. An individual with two identical alleles is homozygous (BB or bb), and an individual with two different alleles is heterozygous (Bb).',
    variants: [
      table('easy', 'Classify each genotype.', ['Homozygous', 'Heterozygous'], [['BB', 0], ['Bb', 1], ['bb', 0], ['Yy', 1]], 'Are the two letters identical?'),
      t(15, 'B is the allele for brown eyes and b is the allele for blue eyes. What is the genotype of a blue-eyed person?', ['bb', 'BB', 'Bb'], 'A recessive trait requires two identical alleles.'),
      multi('medium', 'B is the allele for brown eyes and b is the allele for blue eyes. What are the possible genotypes of a brown-eyed person?', ['BB', 'Bb'], ['bb'], 'One capital letter is enough.'),
      mc('easy', 'How do we represent the recessive allele?', ['By a small letter', 'By a capital letter', 'By a number', 'By the sign ×'], 'The dominant allele takes the capital one.'),
      match('medium', 'Match each genotype with its allele type.', [['BB', 'Dominant + Dominant'], ['Bb', 'Dominant + Recessive'], ['bb', 'Recessive + Recessive']], 'The capital letter stands for the dominant allele.'),
      tf('An individual with the genotype Bb is homozygous.', false, 'Compare the two letters: are they identical?')
    ] },
  { id: 'G10', lesson: 1, concept: 'Mendel and the pea plant',
    explain: 'In the nineteenth century, the scientist Gregor Mendel conducted his experiments on pea plants. He chose them because they have clear contrasting traits that are easy to distinguish, and because their pollination can be easily controlled. He concluded that inherited traits are transmitted according to systematic patterns.',
    variants: [
      t(14, 'On which plant did Mendel conduct his experiments?', ['Pea', 'Wheat', 'Broad bean', 'Maize'], 'Its round seeds grow inside green pods.'),
      multi('easy', 'Why did Mendel choose the pea plant?', ['It has clear contrasting traits', 'Its pollination is easily controlled'], ['It does not produce any seeds', 'It has only one inherited trait'], 'One reason is about what he could see in the plants, the other is about how they are crossed.'),
      mc('easy', 'What did Mendel conclude from the results of his experiments?', ['Traits are transmitted in systematic patterns', 'Traits appear randomly in the offspring', 'Traits are not transmitted to offspring', 'Traits are inherited from the mother only'], 'This idea is the foundation of modern genetics.'),
      mc('medium', 'What did Mendel make sure of before he crossed two pea plants?', ['That each trait was purebred', 'That both had the same age', 'That both had the same trait', 'That neither had any flowers'], 'Example: a pure tall plant with a pure short plant.'),
      mc('easy', 'What is meant by the crossing (hybridization) that Mendel conducted?', ['Breeding two plants that differ in a trait', 'Growing one single plant on its own', 'Watering a plant with different water', 'Cutting the flowers off the plant'], 'It needs two parents.'),
      tf('Before Mendel, it was believed that inherited traits appear randomly.', true, 'Compare it with the systematic patterns that Mendel found.')
    ] },
  { id: 'G11', lesson: 1, concept: 'Contrasting traits in pea plants',
    explain: 'Dominant traits in pea plants: tall stem, axial and purple flowers, inflated and green pods, round and yellow seeds. Recessive traits: short stem, terminal and white flowers, constricted and yellow pods, wrinkled and green seeds.',
    variants: [
      F({ kind: 'pair', t: 'seedShape' }, t(16, 'Which seed shape is the dominant trait in pea plants?', ['Round', 'Wrinkled'], 'Its allele is represented by the capital letter R.'), 'A smooth seed and a seed with an uneven surface'),
      F({ kind: 'pair', t: 'flower' }, t(16, 'Which flower colour is the dominant trait in pea plants?', ['Purple', 'White'], 'Its allele is represented by the capital letter P.'), 'Two pea flowers of different colours'),
      F({ kind: 'pair', t: 'pod' }, mc('easy', 'Which pod colour is the dominant trait in pea plants?', ['Green', 'Yellow', 'Both are dominant'], 'Be careful: the pod is not the seed.'), 'Two pea pods of different colours'),
      F({ kind: 'pair', t: 'stem' }, mc('easy', 'Which stem length is the dominant trait in pea plants?', ['Tall', 'Short', 'Both are dominant'], 'Its allele is represented by the capital letter T.'), 'Two pea plants of different lengths'),
      table('medium', 'Classify the traits of the pea plant.', ['Dominant', 'Recessive'], [['Yellow seeds', 0], ['Yellow pods', 1], ['Axial flowers', 0], ['White flowers', 1]], 'The dominant colour of the seed is not the dominant colour of the pod.'),
      multi('medium', 'Which of the following traits are recessive in pea plants?', ['Constricted pods', 'Terminal flowers', 'Wrinkled seeds'], ['Tall stem'], 'Ask: which traits are masked in a hybrid plant?')
    ] },
  { id: 'G12', lesson: 1, concept: 'Mendel’s first law: Law of Segregation',
    explain: 'When two purebred individuals are crossed for a pair of contrasting traits, the first generation shows only the dominant trait (100%). When individuals of the first generation are crossed with each other, both traits appear in the second generation in a ratio of 3 (dominant) : 1 (recessive).',
    variants: [
      F({ kind: 'cross', a: 'yellow', la: 'YY', b: 'green', lb: 'yy' }, mc('easy', 'Two purebred pea plants are crossed as shown. What is the seed colour of the first generation?', ['All yellow', 'All green', 'Half yellow, half green', 'One quarter green'], 'Every new plant inherits one capital letter at least.'), 'A yellow seed YY crossed with a green seed yy; the result is a question mark'),
      F({ kind: 'cross', a: 'yellow', la: 'Yy', b: 'yellow', lb: 'Yy' }, mc('medium', 'Two plants of the first generation are crossed as shown. What is the ratio of yellow to green seeds in the second generation?', ['3 yellow : 1 green', '1 yellow : 3 green', '1 yellow : 1 green', 'All seeds are yellow'], 'There are four outcomes, and only one of them has no capital letter.'), 'A yellow seed Yy crossed with a yellow seed Yy; the result is a question mark'),
      t(14, 'Two purebred individuals with contrasting traits are crossed. What percentage of the first generation shows the dominant trait?', ['100%', '75%', '50%', '25%'], 'All the individuals are hybrid.'),
      mc('easy', 'What happens to the pair of alleles during the formation of gametes?', ['The two alleles segregate', 'The two alleles join together', 'The two alleles disappear', 'The two alleles are doubled'], 'Each gamete carries only one allele.'),
      mc('easy', 'What is the name of Mendel’s first law?', ['Law of Segregation', 'Law of Independent Assortment', 'Principle of complete dominance', 'Law of exponential growth'], 'Remember what happens to the pair of alleles when gametes are formed.'),
      fill('easy', 'The hybrid plant Yy produces two types of gametes: Y and ___.', ['y', 'Yy', 'YY', 'yy'], 'A gamete carries one letter.')
    ] },
  { id: 'G13', lesson: 1, concept: 'Genetic notations',
    explain: 'P stands for parents, G for gametes, F₁ for the first generation and F₂ for the second generation. The sign × means a cross, ♂ is the male parent and ♀ is the female parent.',
    variants: [
      match('easy', 'Match each notation with its meaning.', [['P', 'Parents'], ['G', 'Gametes'], ['F₁', 'First generation'], ['F₂', 'Second generation']], 'The small number shows the order of the generation.'),
      t(12, 'What does the notation × mean in genetics?', ['A cross', 'Gametes', 'First generation', 'Male parent'], 'It is written between the two parents.'),
      t(12, 'Which notation represents the female parent?', ['♀', '♂', '×', 'G'], 'A circle with a plus sign below it.'),
      mc('easy', 'What does the letter G represent in a genetic diagram?', ['Gametes', 'Parents', 'Second generation', 'A cross'], 'It is the row after the parents, with one letter in each circle.')
    ] },
  { id: 'G14', lesson: 1, concept: 'The Punnett square and how to construct it',
    explain: 'A Punnett square is a scientific tool used to predict the possible genotypes and phenotypes of offspring. We write the gametes of one parent horizontally across the top and the gametes of the other parent vertically along the left side, then fill each cell by combining an allele from each parent.',
    variants: [
      term('A scientific tool used to predict the possible genotypes and phenotypes of offspring resulting from a certain mating.', 'Punnett square', ['Growth curve', 'Genetic screening', 'Genetic counseling'], 'A grid of rows and columns.'),
      mc('easy', 'What do we write across the top and along the left side of a Punnett square?', ['The gametes of the parents', 'The traits of the offspring', 'The names of the parents', 'The number of offspring'], 'Each of them is one letter when we study one trait.'),
      F(sq(['Y', 'y'], ['Y', 'y'], ['?', '', '', '']), t(18, 'What should be written in the cell with the question mark?', ['YY', 'Yy', 'yy'], 'Combine the letter above the column with the letter beside the row.'), 'A Punnett square with the gametes Y and y from each parent; the first cell has a question mark'),
      F(sq(['Y', 'y'], ['Y', 'y'], ['', '', '', '?']), mc('easy', 'What should be written in the cell with the question mark?', ['yy', 'Yy', 'YY', 'y'], 'Combine the letter above the column with the letter beside the row.'), 'A Punnett square with the gametes Y and y from each parent; the last cell has a question mark'),
      order('medium', 'Arrange the steps of constructing a Punnett square.', ['Determine the gametes of each parent', 'Draw a grid of rows and columns', 'Write the gametes at the top and the left side', 'Combine an allele from each parent in every cell'], 'We cannot draw the grid before we know the number of its cells.'),
      mc('medium', 'Why is a Punnett square used in genetics?', ['To predict the possible traits of offspring', 'To change the alleles of the two parents', 'To treat the inherited diseases of a child', 'To increase the number of the offspring'], 'It is a tool that we use before the mating takes place.')
    ] },
  { id: 'G15', lesson: 1, concept: 'Using a Punnett square for one trait',
    explain: 'Crossing two hybrids (Pp with Pp) gives four outcomes: PP, Pp, Pp and pp, i.e. 75% dominant and 25% recessive. Crossing a heterozygous plant with a recessive one (Aa with aa) gives 50% dominant and 50% recessive.',
    variants: [
      F(sq(['P', 'P'], ['p', 'p'], ['?', '?', '?', '?']), mc('easy', 'A plant with purple flowers PP is crossed with a plant with white flowers pp. What is the genotype of all the first generation?', ['Pp', 'PP', 'pp', 'Half PP and half pp'], 'Each cell takes one letter from the top and one letter from the side.'), 'A Punnett square with the gametes P and P at the top, p and p at the side, and question marks in the cells'),
      F(sq(['P', 'p'], ['P', 'p'], ['PP', 'Pp', 'Pp', 'pp']), mc('easy', 'P is the allele for purple flowers, the dominant trait. How many cells of the square give white flowers?', ['One cell', 'Two cells', 'Three cells', 'Four cells'], 'Look for the cell that has no capital letter.'), 'A Punnett square with the cells PP, Pp, Pp and pp'),
      mc('medium', 'Two hybrid pea plants with yellow seeds are crossed. What percentage of the offspring is expected to have green seeds?', ['25%', '50%', '75%', '100%'], 'Draw the square and count the cells with yy.'),
      F(sq(['A', 'a'], ['a', 'a'], ['?', '?', '?', '?']), mc('medium', 'Axial flowers (A) are dominant over terminal flowers (a). A plant Aa is crossed with a plant aa. What are the phenotypes of the offspring?', ['50% axial and 50% terminal', '100% axial', '75% axial and 25% terminal', '100% terminal'], 'Fill the four cells, then count the ones with a capital letter.'), 'A Punnett square with the gametes A and a at the top, and a and a at the side'),
      multi('medium', 'A plant Aa is crossed with a plant aa. What are the possible genotypes of the offspring?', ['Aa', 'aa'], ['AA'], 'Can the two parents together give two capital letters?'),
      mc('medium', 'Two plants with purple flowers were crossed, and a plant with white flowers appeared in the offspring. What are the genotypes of the parents?', ['Pp and Pp', 'PP and PP', 'PP and Pp', 'pp and pp'], 'The white plant took one small letter from each parent.')
    ] },
  { id: 'G16', lesson: 1, concept: 'Mendel’s second law: Law of Independent Assortment',
    explain: 'If two purebred individuals differing in two or more pairs of contrasting traits are crossed, each pair is inherited independently. When analysed separately, each trait appears in the second generation in a ratio of 3 (dominant) : 1 (recessive).',
    variants: [
      mc('easy', 'What does Mendel’s second law deal with?', ['The inheritance of two or more pairs of traits', 'The inheritance of only one pair of traits', 'The growth of the populations in nature', 'The treatment of the inherited diseases'], 'Its example is seed shape together with seed colour.'),
      mc('easy', 'What is the name of Mendel’s second law?', ['Law of Independent Assortment', 'Law of Segregation', 'Principle of complete dominance', 'Law of carrying capacity'], 'One pair of traits does not affect the inheritance of the other pair.'),
      table('medium', 'Classify each statement under the suitable law of Mendel.', ['First law', 'Second law'], [['Crossing a pure tall and a pure short plant', 0], ['Following seed shape and seed colour together', 1], ['One pair of contrasting traits', 0], ['16 combinations in the second generation', 1]], 'Count the pairs of traits that we study.'),
      F({ kind: 'cross', a: 'yellow', la: 'RRYY', b: 'greenW', lb: 'rryy' }, mc('medium', 'A purebred plant with round, yellow seeds is crossed with a plant with wrinkled, green seeds. What are the seeds of the first generation like?', ['All round and yellow', 'All wrinkled and green', 'Half round, half wrinkled', 'All round and green'], 'The first generation is hybrid for both traits.'), 'A smooth yellow seed crossed with an uneven green seed; the result is a question mark'),
      t(16, 'What is the genotype of the first generation when RRYY is crossed with rryy?', ['RrYy', 'RRYY', 'rryy', 'RRyy'], 'Take one letter of each pair from each parent.'),
      tf('The trait of seed shape is inherited independently of the trait of seed colour.', true, 'Remember what “independent assortment” means.')
    ] },
  { id: 'G17', lesson: 1, concept: 'The ratios of inheriting two traits together',
    explain: 'The plant RrYy produces four types of gametes with equal probability: RY, Ry, rY and ry. When two individuals of the first generation are crossed, there are 16 possible combinations, in a ratio of 9 : 3 : 3 : 1.',
    variants: [
      multi('medium', 'Which types of gametes does the plant RrYy produce?', ['RY', 'Ry', 'rY', 'ry'], ['Rr', 'Yy'], 'Each gamete carries one letter for shape and one letter for colour.'),
      t(15, 'How many combinations of gamete fusion are possible when RrYy is crossed with RrYy?', ['16', '4', '8', '9'], 'There are four types of gametes from each parent.'),
      F({ kind: 'pair', t: 'both' }, mc('medium', 'Seed shape and seed colour are studied together. What is the probability of round, yellow seeds in the second generation?', ['9 out of 16', '3 out of 16', '1 out of 16', '4 out of 16'], 'Both traits here are dominant.'), 'Four seeds that differ in shape and colour'),
      match('medium', 'Match each phenotype of the second generation with its probability.', [['Round, yellow seeds', '9 out of 16'], ['Round, green seeds', '3 out of 16'], ['Wrinkled, green seeds', '1 out of 16']], 'The largest number is for both dominant traits, and the smallest is for both recessive traits.'),
      mc('medium', 'Two pea plants TtGg (tall stem, green pods) are crossed. What is the proportion of tall, green-podded plants in the offspring?', ['9 out of 16', '3 out of 16', '1 out of 16', '16 out of 16'], 'Both of the traits we want are dominant.')
    ] },
  { id: 'G18', lesson: 1, concept: 'Genetic diversity in humans',
    explain: 'Every human has a unique genetic structure that determines his or her inherited traits. This explains the wide genetic variation observed among humans, which helps increase the ability to adapt to different environmental conditions and ensures human survival over time.',
    variants: [
      mc('easy', 'What is the reason for the wide variation of inherited traits among humans?', ['Every human has a unique genetic structure', 'All humans have the same genetic structure', 'The DNA of a human changes with clothes', 'Children do not inherit from their parents'], 'Think about what the cells of each person carry.'),
      mc('easy', 'How does genetic variation help humans?', ['It increases their ability to adapt', 'It prevents fertilization', 'It makes all people identical', 'It stops the passing of traits'], 'Environmental conditions differ from one place to another.'),
      mc('medium', 'Why may siblings differ in some inherited traits although they have the same parents?', ['They may inherit different alleles', 'They have different numbers of parents', 'They do not inherit from the mother', 'They all have the same genotype'], 'Each gamete carries one copy, which may differ from one gamete to another.'),
      tf('Genetic variation helps ensure human survival over time.', true, 'Think about facing different environmental conditions.')
    ] },
  { id: 'G19', lesson: 1, concept: 'Inherited diseases and the carrier',
    explain: 'Genes may carry mutations or genetic disorders that lead to a specific disease. In many inherited diseases, the disease-causing allele is recessive. A person with one copy of it and one normal allele appears healthy and is called a carrier. A child is affected only if they inherit two disease-causing alleles, one from each parent.',
    variants: [
      mc('easy', 'What do we call a person who appears healthy but has one copy of a recessive disease-causing allele?', ['A carrier of the disease', 'Affected by the disease', 'A healthy non-carrier', 'Homozygous for the trait'], 'This person shows no symptoms but can pass the allele on to the children.'),
      F({ kind: 'carrier' }, mc('medium', 'Both parents are carriers of a disease-causing allele. What is the probability of a child being born with the disease?', ['25%', '50%', '75%', '100%'], 'An affected child has the genotype rr. Count its cases out of the four.'), 'Two parents Rr and four children: RR, Rr, Rr and rr'),
      F({ kind: 'carrier' }, mc('medium', 'Both parents are carriers of a disease-causing allele. What is the expected percentage of offspring who are carriers but do not show any symptoms?', ['50%', '25%', '75%', '0%'], 'A carrier has the genotype Rr. Count its cases out of the four.'), 'Two parents Rr and four children: RR, Rr, Rr and rr'),
      F({ kind: 'carrier' }, mc('medium', 'Both parents are carriers of a disease-causing allele. What is the expected percentage of healthy offspring who are not carriers?', ['25%', '50%', '75%', '100%'], 'A healthy child who is not a carrier has the genotype RR.'), 'Two parents Rr and four children: RR, Rr, Rr and rr'),
      tf('Genetic diseases appear only from birth.', false, 'Some of them may appear later.'),
      mc('medium', 'How can a child be affected by a recessive inherited disease although both parents appear healthy?', ['It inherited the allele from both parents', 'It inherited the allele from one parent', 'It caught the disease by an infection', 'It ate some food that was not clean'], 'Each of the two carries one copy whose symptoms do not appear.')
    ] },
  { id: 'G20', lesson: 1, concept: 'Examples: thalassemia and galactosemia',
    explain: 'Thalassemia (Mediterranean anaemia) is an inherited disease affecting haemoglobin production and causing anaemia with variable degrees. Galactosemia is a rare inherited disease in which the body cannot break down galactose, causing health problems in infants such as vomiting, yellowing of the skin and eyes, and poor growth.',
    variants: [
      t(15, 'Which of the following is an inherited disease?', ['Thalassemia', 'Influenza', 'Common cold', 'Food poisoning'], 'Leave out what is caused by an infection or spoiled food.'),
      mc('easy', 'What does thalassemia affect?', ['Haemoglobin production', 'The breakdown of galactose', 'The colour of the eyes', 'The height of the body'], 'It causes anaemia.'),
      mc('easy', 'An infant suffers from vomiting and poor growth because the body cannot break down a certain sugar. Which inherited disease may this be?', ['Galactosemia', 'Thalassemia', 'Influenza', 'Common cold'], 'The name of the disease comes from the name of the sugar.'),
      table('medium', 'Classify each statement under the suitable disease.', ['Thalassemia', 'Galactosemia'], [['Anaemia with variable degrees', 0], ['A sugar cannot be broken down', 1], ['Affects haemoglobin', 0], ['Vomiting and yellow skin in infants', 1]], 'One of them is about the blood and the other is about a sugar.'),
      multi('medium', 'Which problems may appear in an infant with galactosemia?', ['Vomiting', 'Yellow skin and eyes', 'Poor growth'], ['An increase in haemoglobin'], 'The book names three signs, and none of them is about the blood.')
    ] },
  { id: 'G21', lesson: 1, concept: 'Marriage between close relatives, genetic screening and counseling',
    explain: 'Relatives typically share some of the genes inherited from common ancestors, so the likelihood that both carry the same disease-causing allele is higher. For this reason, medical screening before marriage is recommended. Comprehensive genetic screening helps in early detection, and genetic counseling helps families evaluate the probability of inheriting genetic diseases.',
    variants: [
      mc('easy', 'Why does the probability of some inherited diseases increase in marriages between close relatives?', ['They share genes from common ancestors', 'They live together in the same place', 'All of their alleles are dominant', 'They do not produce any gametes'], 'Both of them may carry the same disease-causing allele.'),
      mc('easy', 'What is the purpose of comprehensive genetic screening?', ['Early detection of genetic disorders', 'Treating the damaged genes', 'Modifying undesirable traits', 'Producing completely new genes'], 'It is a test, not a treatment.'),
      t(16, 'When do health authorities recommend screening for certain inherited diseases?', ['Before marriage', 'After the age of 60', 'During a common cold'], 'The right time helps protect future generations.'),
      multi('medium', 'Which ways help reduce the transmission of inherited diseases?', ['Medical screening before marriage', 'Genetic counseling'], ['Washing hands well', 'Avoiding cold drinks'], 'Leave out what protects from infection or colds.'),
      multi('medium', 'What do specialists do in genetic counseling?', ['Analyse family medical histories', 'Conduct precise genetic tests'], ['Measure the height of the family'], 'The goal is to evaluate the probability of inheriting a disease.'),
      mc('medium', 'What is the advantage of comprehensive genetic screening over examining only one gene?', ['It examines thousands of genes at once', 'It examines a single gene each time', 'It changes the genes of the patient', 'It makes all doctors unnecessary'], 'Think about the meaning of the word “comprehensive”.')
    ] },
  { id: 'G22', lesson: 1, boss: true, concept: 'Big challenge: analysing a cross',
    explain: 'To analyse any cross: determine the gametes of each parent, fill a Punnett square, then count the types. Crossing HhBb with hhbb gives four phenotypes with equal probability, 25% each.',
    variants: [
      z(mc('hard', 'A curly-haired, brown-eyed man (HhBb) marries a straight-haired, blue-eyed woman (hhbb). What percentage of the offspring is expected to have straight hair and blue eyes?', ['25%', '50%', '75%', '100%'], 'The mother produces one type of gametes, hb, and the father produces four types.')),
      z(mc('hard', 'A tall pea plant was crossed with a short one. The offspring were 50 tall plants and 50 short plants. What is the genotype of the tall parent?', ['Tt', 'TT', 'tt', 'It cannot be known'], 'Each short plant took one recessive allele from each parent.')),
      z(mc('hard', 'Crossing two hybrid plants Yy produced 400 seeds. How many yellow seeds do we expect?', ['300', '100', '200', '400'], 'The ratio is 3 to 1, which means four parts.')),
      z(F(sq(['Y', 'y'], ['?', '?'], ['YY', 'Yy', 'YY', 'Yy']), mc('hard', 'The gametes of one parent were erased from the square. What is the genotype of this parent?', ['YY', 'Yy', 'yy', 'It cannot be known'], 'Which letter did this parent add in each row?'), 'A Punnett square with the cells YY, Yy, YY and Yy, and question marks for the gametes at the side')),
      z(mc('hard', 'Two plants RrYy are crossed. How many outcomes out of 16 give wrinkled seeds of any colour?', ['4', '3', '1', '12'], 'Add the wrinkled yellow seeds and the wrinkled green seeds.'))
    ] },

  /* ---------- Lesson 2 · Natural Selection and Artificial Selection (pages 75-83) ---------- */
  { id: 'H1', lesson: 2, concept: 'The population',
    explain: 'A population is a group of individuals of the same species that can reproduce with one another and live in the same place at the same time. Populations are not static.',
    variants: [
      term('A group of individuals of the same species that can reproduce with one another and live in the same place at the same time.', 'Population', ['Ecosystem', 'Carrying capacity', 'Genetic diversity'], 'Example: the rabbits of one meadow.'),
      multi('easy', 'What are the conditions for a group to be a population?', ['The same species', 'The same place', 'They can reproduce together'], ['Different species'], 'Check every part of the definition.'),
      mc('easy', 'Which of the following represents a population?', ['Rabbits of one species on one farm', 'Rabbits and gazelles in one forest', 'Different kinds of fish in one lake', 'Trees and birds in the same garden'], 'Look for one kind of living organism in one place.'),
      tf('The number of individuals in a population is static and never changes.', false, 'It may increase rapidly, and it may suddenly collapse.'),
      mc('medium', 'What does the continuous change in the numbers of populations reflect?', ['Interaction between organisms and environmental factors', 'The fact that living organisms do not need any food', 'The fact that living organisms no longer reproduce', 'The stability of all the conditions around organisms'], 'Think about what surrounds an organism and affects it.')
    ] },
  { id: 'H2', lesson: 2, concept: 'The rabbits: growth of a population in a new environment',
    explain: 'When a small population of rabbits is introduced into an environment rich in food, it first acclimates, then reproduces and increases rapidly. As it increases, food resources begin to deplete and competition increases, so the growth rate slows down. Then the population size reaches a state of relative stability.',
    variants: [
      order('medium', 'Arrange what happens to rabbits introduced into an environment rich in food.', ['They acclimate to the environment', 'Their number increases rapidly', 'Food depletes and competition increases', 'Their number becomes relatively stable'], 'Begin with the rabbits getting used to the new place.'),
      mc('easy', 'Why does the number of rabbits increase rapidly after they acclimate to the new environment?', ['Food is abundant and there are no competitors', 'Diseases are spreading quickly among them', 'The space available to them is very small', 'There are many predators around the rabbits'], 'Think about the environment as it was when the rabbits arrived.'),
      t(15, 'What happens to food resources when the number of rabbits increases greatly?', ['They begin to deplete', 'They keep increasing', 'They do not change'], 'Every new rabbit needs to eat.'),
      mc('easy', 'What makes the growth rate of the rabbit population slow down?', ['Increased competition for resources', 'Increased amounts of available food', 'More space for the rabbits to live', 'The disappearance of all predators'], 'Imagine many rabbits and little food.')
    ] },
  { id: 'H3', lesson: 2, concept: 'The growth curve and its four phases',
    explain: 'The growth curve represents the change in the number of individuals over time. It has four main phases: the lag phase, the exponential growth phase, the slow down phase and the stationary phase (carrying capacity).',
    variants: [
      F({ kind: 'curve', mark: 2 }, mc('easy', 'What is the name of the phase marked with a question mark on the growth curve?', ['Exponential growth phase', 'Lag phase', 'Slow down phase', 'Stationary phase'], 'The line rises steeply here.'), 'A growth curve with four phases; the question mark is above the second one'),
      F({ kind: 'curve', mark: 4 }, t(16, 'What is the name of the phase marked with a question mark on the growth curve?', ['Stationary phase', 'Lag phase', 'Exponential growth phase', 'Slow down phase'], 'The line is horizontal here.'), 'A growth curve with four phases; the question mark is above the fourth one'),
      F({ kind: 'curve', mark: 1 }, t(16, 'What is the name of the phase marked with a question mark on the growth curve?', ['Lag phase', 'Stationary phase', 'Exponential growth phase', 'Slow down phase'], 'The number is still small and the individuals are new to the place.'), 'A growth curve with four phases; the question mark is above the first one'),
      order('easy', 'Arrange the phases of the growth curve.', ['Lag phase', 'Exponential growth phase', 'Slow down phase', 'Stationary phase'], 'Remember the story of the rabbits from the beginning.'),
      mc('medium', 'What causes a population to enter the slow down phase?', ['Fewer resources and more competition', 'More resources and less competition', 'An increase in the available space', 'The absence of diseases and parasites'], 'What becomes less when there are many individuals?'),
      F({ kind: 'curveXYZ' }, mc('medium', 'During which stage was the growth rate of the rabbit population greater?', ['Stage XY', 'Stage YZ', 'It was equal in both', 'There was no growth'], 'In one stage food was abundant; in the other the number came close to the carrying capacity.'), 'A growth curve with the points X, Y and Z and the line of the carrying capacity')
    ] },
  { id: 'H4', lesson: 2, concept: 'Exponential growth',
    explain: 'Under ideal conditions, the number of individuals in a population can multiply rapidly. This is called exponential growth: 2, then 4, then 8, then 16. It is expressed mathematically as powers of 2.',
    variants: [
      term('The rapid multiplication of the number of individuals in a population under ideal conditions.', 'Exponential growth', ['Environmental resistance', 'Carrying capacity', 'Stationary phase'], 'In mathematics it is written as powers of 2.'),
      F({ kind: 'double' }, mc('easy', 'The number doubles in each generation, as shown. What is the next number?', ['16', '10', '12', '14'], 'Multiply the last number by 2.'), 'Dots that double: 2, then 4, then 8, then a question mark'),
      t(16, 'A population of 4 individuals grows exponentially by doubling. What is its number after one generation?', ['8', '5', '6', '16'], 'Double the number once.'),
      mc('medium', 'Which series of numbers represents exponential growth, as in the book?', ['2 → 4 → 8 → 16', '2 → 4 → 6 → 8', '16 → 8 → 4 → 2', '2 → 2 → 2 → 2'], 'Each number is double the number before it.'),
      tf('In nature, exponential growth continues indefinitely.', false, 'Are food, water and space unlimited?')
    ] },
  { id: 'H5', lesson: 2, concept: 'Environmental resistance',
    explain: 'Environmental resistance is the environmental factors that limit the growth of a population as the number of individuals increases. It includes: depletion of resources, increased competition among individuals for resources, and rapid spread of diseases and parasites.',
    variants: [
      term('Environmental factors that appear as the number of individuals increases and limit population growth.', 'Environmental resistance', ['Carrying capacity', 'Exponential growth', 'Genetic factors'], 'It includes the depletion of resources and the spread of diseases.'),
      multi('easy', 'Which of the following are forms of environmental resistance?', ['Depletion of resources', 'Increased competition', 'Spread of diseases'], ['Abundance of food'], 'Look for what holds growth back.'),
      mc('easy', 'What prevents exponential growth from continuing indefinitely?', ['Environmental resistance', 'Increase in resources', 'Adaptation', 'Genetic diversity'], 'A group of factors that limit growth.'),
      mc('medium', 'Why do diseases spread faster when the number of individuals in a population increases?', ['Individuals are many and close together', 'Each individual gets a lot more food', 'The place around them becomes wider', 'The competition among them is weaker'], 'Think about a crowded place.'),
      why('medium', 'Population growth does not continue at the same rate indefinitely.', ['Because environmental resources', 'are limited', 'so competition increases', 'and growth slows down'], ['never run out'], 'Begin with food, water and space.')
    ] },
  { id: 'H6', lesson: 2, concept: 'Carrying capacity',
    explain: 'The carrying capacity is the maximum number of individuals of a particular species that the environment can support continuously without degrading its resources. If a population exceeds it, resources are not enough and the number of individuals decreases.',
    variants: [
      term('The maximum number of individuals of a species that the environment can support continuously without degrading its resources.', 'Carrying capacity', ['Environmental resistance', 'Population', 'Exponential growth'], 'It is the limit at which population growth stops.'),
      F({ kind: 'curveXYZ', mark: 'K' }, t(16, 'What does the dashed line marked with a question mark represent?', ['Carrying capacity', 'Lag phase', 'Exponential growth', 'Time'], 'The number becomes stable there and does not go beyond it.'), 'A growth curve that approaches a horizontal dashed line marked with a question mark'),
      mc('medium', 'Why does the number of individuals decrease when a population exceeds the carrying capacity of the environment?', ['The resources are not enough for all', 'The resources increase a great deal', 'The individuals all stop breathing', 'The competition among them disappears'], 'Think about a meadow that can feed 100 rabbits but has 150.'),
      mc('medium', 'The resources of a meadow can support 80 gazelles continuously. There are now 120 gazelles in it. What do we expect?', ['The number of gazelles decreases', 'The number of gazelles doubles', 'The number stays 120 for ever', 'The area of the meadow increases'], 'Compare the present number with what the environment can support.'),
      tf('The carrying capacity is the minimum number of individuals that can survive in the environment.', false, 'Go back to the first words of its definition.')
    ] },
  { id: 'H7', lesson: 2, concept: 'Carrying capacity in nature reserves',
    explain: 'In nature reserves, ecologists and biologists monitor the populations of living organisms to intervene when necessary and prevent an excessive increase or a sharp decline in the population size, thereby maintaining ecosystem balance.',
    variants: [
      mc('easy', 'Why do scientists monitor the populations of living organisms in nature reserves?', ['To maintain ecosystem balance', 'To increase numbers without limit', 'To sell the animals of the reserve', 'To change the colours of animals'], 'An excessive increase and a sharp decline are both harmful.'),
      multi('medium', 'What do scientists try to prevent in a nature reserve?', ['An excessive increase in numbers', 'A sharp decline in numbers'], ['Numbers that stay balanced'], 'Balance is the goal.'),
      tf('Determining the carrying capacity is extremely important in nature reserves.', true, 'How do scientists know the suitable number for the place?')
    ] },
  { id: 'H8', lesson: 2, concept: 'Environmental factors and genetic factors',
    explain: 'Population growth is affected by environmental factors (all the living and non-living components of an organism’s environment, such as food, water and temperature) and genetic factors (responsible for the inherited traits that affect its ability to adapt, survive and reproduce).',
    variants: [
      table('medium', 'Classify the factor that changed the population size in each case.', ['Environmental', 'Genetic'], [['Growth of wheat after heavy rainfall', 0], ['Spread of an inherited disease among animals', 1], ['Strong beaks that crack hard seeds', 1], ['Fewer fish because of water pollution', 0]], 'Is the cause around the organism or in its inherited traits?'),
      t(16, 'Which of the following is an environmental factor affecting population growth?', ['Amount of available food', 'Fur colour', 'Beak shape', 'Genetic diversity'], 'Look for what is around the organism, not in its body.'),
      multi('easy', 'Which of the following are environmental factors?', ['Temperature', 'Water', 'Predators'], ['Inherited sharp eyesight'], 'Leave out what is passed from parents to offspring.'),
      mc('easy', 'Which factor caused the fish population to decrease in a lake full of waste?', ['An environmental factor', 'A genetic factor', 'Artificial selection', 'Exponential growth'], 'Is the cause in the water or in the genes of the fish?'),
      mc('easy', 'Some birds inherited strong beaks from their parents, so they could crack hard seeds. Which type of factor helped them survive?', ['A genetic factor', 'An environmental factor', 'Environmental resistance', 'Carrying capacity'], 'Pay attention to the word “inherited”.'),
      mc('medium', 'Why do environmental factors directly affect population size?', ['They are essential needs for survival', 'They pass from parents to offspring', 'They stay the same and never change', 'They affect plants but not animals'], 'Think about food and water.')
    ] },
  { id: 'H9', lesson: 2, concept: 'When the environment flourishes or degrades',
    explain: 'When resources are abundant, the chances of survival and reproduction increase, leading to an increase in population size. In situations of resource scarcity or high risk, the population size declines due to reduced reproduction rates, increased mortality rates, or both.',
    variants: [
      mc('easy', 'What happens to the population size when resources are abundant?', ['It increases', 'It declines', 'It becomes zero'], 'The chances of survival and reproduction are better.'),
      t(15, 'What happens to the population size when resources are scarce?', ['It declines', 'It increases', 'It doubles'], 'Reproduction rates are reduced.'),
      multi('medium', 'What makes the population size decline when the environment degrades?', ['Reduced reproduction rates', 'Increased mortality rates'], ['Increased birth rates', 'Abundance of water'], 'One cause is about new individuals and the other is about the present ones.'),
      match('medium', 'Match each case with its effect on the population size.', [['Rainfall and abundant food', 'The number increases'], ['A long, severe drought', 'The number decreases'], ['Reaching the carrying capacity', 'The number is relatively stable']], 'Think about the resources in each case.')
    ] },
  { id: 'H10', lesson: 2, concept: 'Genetic variation and traits that affect survival',
    explain: 'Individuals within a population are not identical. Genetic variation may give some individuals a greater ability to cope with environmental conditions. Inherited traits that affect survival include fur colour, disease resistance, the ability to tolerate extreme heat or cold, sharp eyesight and a strong sense of smell.',
    variants: [
      t(16, 'Which trait helps an organism survive in a cold environment?', ['Thick fur', 'Short neck', 'Sharp eyesight', 'Ability to swim'], 'What keeps the body warm?'),
      multi('easy', 'Which inherited traits affect the survival of living organisms?', ['Fur colour', 'Disease resistance', 'Strong sense of smell'], ['Amount of rainfall'], 'Leave out what is not in the body of the organism.'),
      mc('medium', 'What is the benefit of genetic variation within a population?', ['Some individuals can cope better with conditions', 'All the individuals become exactly identical', 'None of the individuals is able to reproduce', 'The amount of food in the environment increases'], 'Not everyone is the same in difficult times.'),
      mc('easy', 'Why are long-necked giraffes more likely to survive when the leaves are high?', ['They can reach more food', 'They do not need any food', 'They can swim much faster', 'Their fur is much thicker'], 'Think about the height of the tree leaves.'),
      tf('All the individuals within a population are identical in their inherited traits.', false, 'Remember the meaning of the word “variation”.')
    ] },
  { id: 'H11', lesson: 2, concept: 'The concept of natural selection',
    explain: 'Natural selection explains how populations evolve over time. Individuals with inherited traits suited to their environment are more likely to survive and reproduce, so these beneficial traits are passed to offspring and become more common generation after generation. The environment does not give the organism new traits; it selects from the traits that individuals already have.',
    variants: [
      term('A process in which individuals with inherited traits suited to their environment are more likely to survive and reproduce.', 'Natural selection', ['Artificial selection', 'Exponential growth', 'Genetic counseling'], 'The environment decides who survives.'),
      order('medium', 'Arrange the steps of natural selection.', ['Individuals differ in their inherited traits', 'Those with beneficial traits live longer', 'They have a greater chance to reproduce', 'Their traits spread in the next generations'], 'Begin with the differences that already exist.'),
      tf('In natural selection, the environment gives the organism new traits.', false, 'The environment selects from traits that already exist.'),
      mc('easy', 'What happens to the proportion of beneficial traits as natural selection is repeated over generations?', ['It increases', 'It decreases', 'It disappears', 'It stays the same'], 'The individuals that have them reproduce more.'),
      mc('medium', 'Why does the proportion of less beneficial traits decrease in a population over time?', ['Individuals with them reproduce at lower rates', 'Individuals with them live longer than others', 'The environment does not affect them at all', 'They change their own traits as they wish'], 'They may die before passing their traits on.'),
      why('medium', 'The number of individuals carrying beneficial traits increases over generations.', ['Because they live longer', 'and reproduce more', 'so their traits are passed', 'to the next generation'], ['and leave no offspring'], 'Begin with survival, then reproduction.')
    ] },
  { id: 'H12', lesson: 2, concept: 'Moths and the Industrial Revolution',
    explain: 'Before the Industrial Revolution, tree trunks were light-coloured, so light-coloured moths were less visible to predators. After it, air pollution made the trunks dark, so dark-coloured moths were less likely to be eaten and their number increased, whereas the number of light-coloured moths decreased.',
    variants: [
      t(18, 'Tree trunks are light-coloured. Which moths have a greater chance of survival?', ['Light-coloured', 'Dark-coloured', 'Both equally'], 'Which one is harder for the bird to see?'),
      mc('easy', 'Air pollution made the tree trunks dark. What happened to the light-coloured moths?', ['Their number decreased', 'Their number increased', 'Their number did not change', 'Their colour became green'], 'They became more visible on the dark trunk.'),
      mc('medium', 'Which factor helped the dark-coloured moths survive in the industrial area?', ['Their colour is like the trunks', 'They are larger than the others', 'They fly faster than the birds', 'They have more food than others'], 'Compare the moth with what it is standing on.'),
      order('medium', 'Arrange what happened to the moths after the Industrial Revolution.', ['The air became polluted', 'The tree trunks became dark', 'Birds ate the light-coloured moths', 'Dark-coloured moths became more common'], 'Begin with what the factories caused.'),
      mc('medium', 'If the air becomes clean and the trunks become light-coloured again, what do we expect over generations?', ['Light-coloured moths increase', 'Dark-coloured moths increase', 'All the moths disappear', 'Nothing changes at all'], 'Which colour is now hidden from the birds?'),
      tf('A single moth became dark during its life because of the smoke.', false, 'Natural selection works on traits that already exist.')
    ] },
  { id: 'H13', lesson: 2, concept: 'Mathematical understanding: rabbits and predation',
    explain: 'Out of 60 fast-moving rabbits 50 remained, and out of 40 slow-moving rabbits 10 remained. So speed is a trait that helped survival. The greater the ratio of survivors carrying a particular trait, the greater the chance that it is passed on to future generations.',
    variants: [
      F({ kind: 'survive' }, mc('easy', 'The figure shows the number of rabbits before and after predation. How many fast rabbits were eaten?', ['10', '50', '60', '30'], 'Subtract the number that remained from the first number.'), 'Bars: fast rabbits 60 then 50, slow rabbits 40 then 10'),
      F({ kind: 'survive' }, mc('easy', 'The figure shows the number of rabbits before and after predation. How many slow rabbits were eaten?', ['30', '10', '40', '50'], 'Subtract the number that remained from the first number.'), 'Bars: fast rabbits 60 then 50, slow rabbits 40 then 10'),
      F({ kind: 'survive' }, mc('medium', 'What do you conclude from the numbers of rabbits before and after predation?', ['Being fast helps survival', 'Being slow helps survival', 'Speed does not affect survival', 'Predation increases the rabbits'], 'Which of the two groups lost more individuals?'), 'Bars: fast rabbits 60 then 50, slow rabbits 40 then 10'),
      mc('medium', 'More fast rabbits than slow rabbits survived predation. What do we expect in the next generations?', ['The proportion of fast rabbits increases', 'The proportion of slow rabbits increases', 'The two groups become equal in number', 'All of the fast rabbits will disappear'], 'Those that survive reproduce and pass their traits on.'),
      tf('Natural selection is a cumulative process that occurs over successive generations.', true, 'Are a few days enough for a trait to spread?')
    ] },
  { id: 'H14', lesson: 2, concept: 'Artificial selection and its examples',
    explain: 'Artificial selection is a process in which humans select plants or animals that have desirable traits and breed or propagate them to produce offspring in which these traits are more pronounced.',
    variants: [
      term('A process in which humans select plants or animals that have desirable traits and breed or propagate them.', 'Artificial selection', ['Natural selection', 'Environmental resistance', 'Exponential growth'], 'The farmer decides which individuals are wanted.'),
      multi('easy', 'Which of the following are examples of artificial selection?', ['Selecting hens with higher egg-laying rates', 'Selecting plants that produce larger fruits'], ['Increase in dark-coloured moths after pollution', 'Bird migration in winter'], 'Who decides what reproduces in each case?'),
      mc('easy', 'A farmer selects the female cows with the highest milk production and breeds them. What does the farmer expect after several generations?', ['Average milk production increases', 'Average milk production decreases', 'The cows stop reproducing', 'The colour of the milk changes'], 'The offspring are more likely to inherit the selected trait.'),
      t(16, 'Which of the following is a purpose of artificial selection?', ['Increasing agricultural crop production', 'Reducing the number of predators', 'Helping less-adapted individuals survive', 'Increasing environmental pollution'], 'Think about what humans need.'),
      mc('medium', 'To obtain a good breed for meat, which cattle does the breeder select?', ['Those with higher meat production', 'Those with the smallest bodies', 'Those with the slowest growth', 'Any cattle, without selection'], 'The selected trait is the desirable one.')
    ] },
  { id: 'H15', lesson: 2, concept: 'Comparing natural selection and artificial selection',
    explain: 'In natural selection, the environment is the factor that allows the best-adapted individuals to survive. It usually occurs gradually over long periods and is associated with survival and adaptation. In artificial selection, humans select the desirable traits. Change may occur in a relatively short period, and it is associated with meeting human needs and interests.',
    variants: [
      table('easy', 'Classify each statement.', ['Natural', 'Artificial'], [['The affecting factor is the environment', 0], ['The affecting factor is humans', 1], ['Usually occurs over long periods', 0], ['Takes a relatively short period', 1]], 'Who drives the selection process?'),
      table('medium', 'Classify each example.', ['Natural', 'Artificial'], [['Spread of dark-coloured moths after pollution', 0], ['Breeding dogs with specific behavioural traits', 1], ['Survival of the fast rabbits', 0], ['Propagating a plant with large fruits', 1]], 'Did humans select the individuals?'),
      t(16, 'Which type of selection may occur in a relatively short period of time?', ['Artificial', 'Natural', 'Both at the same speed'], 'One of them is driven directly by humans.'),
      mc('easy', 'What is artificial selection associated with?', ['Meeting human needs and interests', 'Adaptation to the environment', 'Escaping from the predators', 'Changes in the temperature'], 'Why does a farmer choose one breed and not another?'),
      mc('medium', 'What do natural selection and artificial selection have in common?', ['Certain traits become more common over generations', 'Humans are the ones who select the desirable traits', 'The environment alone selects the beneficial traits', 'The selected traits are not passed on to offspring'], 'Compare the result of each one after a long time.')
    ] },
  { id: 'H16', lesson: 2, concept: 'Artificial selection techniques',
    explain: 'Traditional techniques include crossbreeding good breeds and selecting the best plants for cultivation. Modern techniques include gamete preservation and tissue culture. Tissue culture helps produce disease-free plants, while gene banks preserve important gametes, cells and valuable breeds.',
    variants: [
      table('medium', 'Classify the techniques of artificial selection.', ['Traditional', 'Modern'], [['Crossbreeding good breeds', 0], ['Tissue culture', 1], ['Selecting the best plants for cultivation', 0], ['Gamete preservation', 1]], 'Which of them needs a laboratory?'),
      mc('easy', 'What is the benefit of tissue culture in plants?', ['It helps produce disease-free plants', 'It increases the diseases of plants', 'It prevents the growth of plants', 'It changes the colour of the soil'], 'Think about the health of the new plant.'),
      mc('easy', 'What do gene banks preserve?', ['Gametes, cells and valuable breeds', 'Money, gold and valuable coins', 'Fresh water from different rivers', 'Fertilizers and pesticides'], 'They support treatment, research and biodiversity protection.'),
      t(16, 'Which of the following is a modern technique?', ['Tissue culture', 'Selecting the best plants', 'Crossbreeding good breeds'], 'It is done in a laboratory.'),
      mc('medium', 'What is the potential hazard of always breeding only one desirable breed?', ['Reducing genetic diversity', 'Increasing genetic diversity', 'Increasing the number of species', 'Losing the desirable trait at once'], 'What happens to the other breeds that were not selected?')
    ] },
  { id: 'H17', lesson: 2, boss: true, concept: 'Big challenge: analysing changes in populations',
    explain: 'To explain how a trait changes in a population, ask: who selected, the environment or humans? And who survived and reproduced more? To explain a change in numbers, compare the resources with the carrying capacity.',
    variants: [
      z(mc('hard', 'A population of 100 moths, half light-coloured and half dark-coloured, lives on dark trunks. Birds ate 40 light-coloured and 10 dark-coloured moths. How many dark-coloured moths remained?', ['40', '10', '50', '60'], 'Start with the number of dark-coloured moths before predation.')),
      z(mc('hard', 'A farmer planted one breed of wheat whose plants are genetically identical. Then a new disease spread. Why may the whole crop be lost?', ['There is little genetic diversity among the plants', 'There is great genetic diversity among the plants', 'Wheat plants do not need any water in order to grow', 'The carrying capacity of the field has increased'], 'If all the plants are alike, is there one that can resist the disease?')),
      z(mc('hard', 'A population starts with two individuals and doubles in each generation. After how many generations does the number become 16?', ['3 generations', '4 generations', '7 generations', '8 generations'], 'Write the numbers: 2, then its double, and count the steps.')),
      z(mc('hard', 'The number of rabbits reached 200, which is the carrying capacity. Then half of the meadow burned. What do we expect for the carrying capacity and the number of rabbits?', ['Both of them decrease', 'Both of them increase', 'Only the rabbits increase', 'Neither of them changes'], 'What happened to the food and the space?')),
      z(multi('hard', 'Which of the following cases are natural selection, not artificial selection?', ['Survival of white-furred foxes in the snow', 'Survival of birds whose beaks suit hard seeds'], ['Breeding hens that lay many eggs', 'Crossing plants with large fruits'], 'Leave out every case in which humans made the choice.'))
    ] },
  { id: 'H18', lesson: 2, bonus: true, concept: 'Enrichment: lichens and the environment',
    explain: 'Lichens are organisms formed through a symbiotic relationship between a fungus and a unicellular alga or cyanobacterium. They are used as environmental bioindicators because their presence or absence indicates the quality of air and the pollution level.',
    variants: [
      mc('easy', 'Why are lichens used as environmental bioindicators?', ['Their presence or absence shows the quality of air', 'They feed on the moths that live on the tree trunks', 'They increase the pollution of the air around them', 'They live only under the ground, far from the air'], 'They disappeared from the tree trunks after the Industrial Revolution.'),
      multi('medium', 'With which organisms can a fungus live to form lichens?', ['A unicellular alga', 'A cyanobacterium'], ['A dark-coloured moth'], 'Tiny organisms: you cannot see a single one of them with the naked eye.'),
      mc('medium', 'A researcher noticed that lichens had disappeared from the trees of an area. What can the researcher conclude?', ['The air of the area is polluted', 'The air of the area is clean', 'The trees of the area are young', 'There are no birds in the area'], 'Remember what happened to the trees near the factories.')
    ] }
];

/* The same generated pictures as the Arabic file (science/assets/p3g_*.webp). The label never states the answer. */
const SCENE = {
  family: ['A family: a father, a mother, a son and a daughter', 'p3g_family'], brothers: ['Three brothers who differ in height and hair', 'p3g_brothers'], dna: ['A coloured model beside a microscope', 'p3g_dna'],
  greenhouse: ['A glass greenhouse with small plants', 'p3g_greenhouse'], pollinate: ['A hand touching a flower with a small brush', 'p3g_pollinate'], flowers: ['Two potted plants, one with purple flowers and one with white flowers', 'p3g_flowers'],
  peas: ['A plant with green pods', 'p3g_peas'], milk: ['A glass of milk and a baby bottle', 'p3g_milk'], bloodtest: ['A hand holding a test tube in a laboratory', 'p3g_bloodtest'], counsel: ['A doctor talking to a woman in a clinic', 'p3g_counsel'],
  sequencer: ['An analysis device in a laboratory', 'p3g_sequencer'], rabbits2: ['Two rabbits in a green meadow', 'p3g_rabbits2'], reserve: ['A reserve with trees and a gazelle near the water', 'p3g_reserve'], lake: ['A lake with waste and a fish, and a factory far away', 'p3g_lake'],
  finch: ['A bird cracking a hard fruit with its beak', 'p3g_finch'], wheat: ['A wheat field after the rain', 'p3g_wheat'], gazelle: ['Two gazelles on dry land', 'p3g_gazelle'], giraffes: ['Two giraffes of different heights beside a tree', 'p3g_giraffes'],
  moth_dark: ['A dark moth on a black tree trunk', 'p3g_moth_dark'], factory: ['A factory with black smoke among trees', 'p3g_factory'], lichen: ['Green patches on a tree trunk', 'p3g_lichen'], rabbit_run: ['A rabbit running in a meadow', 'p3g_rabbit_run'],
  cow: ['A cow in a pasture', 'p3g_cow'], farmer: ['A farmer in a wheat field', 'p3g_farmer'], tomato: ['A box of large tomatoes in a field', 'p3g_tomato'], tissue: ['Glass jars with small plants in them', 'p3g_tissue'], genebank: ['A cooling tank and a hand lifting small tubes', 'p3g_genebank']
};
const ADD = {
  G1: { 3: 'dna', 5: 'family' }, G2: { 5: 'dna' }, G4: { 3: 'family' }, G10: { 3: 'greenhouse', 4: 'pollinate', 6: 'greenhouse' }, G15: { 6: 'flowers' }, G17: { 5: 'peas' }, G18: { 3: 'brothers' },
  G20: { 3: 'milk' }, G21: { 2: 'sequencer', 3: 'bloodtest', 5: 'counsel', 6: 'sequencer' },
  H1: { 5: 'rabbits2' }, H2: { 2: 'rabbits2' }, H7: { 1: 'reserve', 3: 'reserve' }, H8: { 4: 'lake', 5: 'finch' }, H9: { 1: 'wheat', 2: 'gazelle' }, H10: { 3: 'giraffes' },
  H12: { 2: 'factory', 3: 'factory', 6: 'moth_dark' }, H13: { 4: 'rabbit_run' }, H14: { 3: 'cow' }, H16: { 2: 'tissue', 3: 'genebank', 5: 'tomato' }, H17: { 2: 'farmer' }, H18: { 1: 'lichen' }
};
window.IDEAS.forEach(idea => Object.entries(ADD[idea.id] || {}).forEach(([n, k]) => {
  const v = idea.variants[n - 1];
  Object.assign(v, { fig: 'p3Photo', pic: { src: [SCENE[k][1]], label: SCENE[k][0] } });
}));
})();
