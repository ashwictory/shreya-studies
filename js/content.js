/*
 * Content library — lessons and activities keyed by subject.
 * Activity types: 'quiz' (multiple choice), 'match' (tap-to-pair),
 * 'teachback' (explain in your own words).
 */
const CONTENT = {

  /* ---------------- MATH: FRACTIONS (3.NS.3) ---------------- */
  fractions: {
    label: 'Fractions', icon: '🍕', color: '#ff8a3d',
    learn: {
      'frac-learn-1': {
        title: 'What is a fraction?',
        html: `<p>A <b>fraction</b> is a piece of something whole!</p>
          <p>Imagine a pizza cut into <b>4 equal slices</b>. If you eat 1 slice, you ate <b>1 out of 4</b> slices. We write that as <b>1/4</b>.</p>
          <ul><li>The <b>numerator</b> (top number) tells how many pieces you have.</li>
          <li>The <b>denominator</b> (bottom number) tells how many equal pieces the whole was cut into.</li></ul>
          <p>3/4 means: 3 pieces out of 4 equal pieces. 🍕</p>`
      },
      'frac-learn-2': {
        title: 'Improper fractions & mixed numbers',
        html: `<p>Usually the top number is smaller than the bottom (like 3/4). That's a <b>proper fraction</b> — less than 1 whole.</p>
          <p>But what if you have <b>5 slices of pizza cut in quarters</b>? That's more than 1 whole pizza! We call 5/4 an <b>improper fraction</b>.</p>
          <p>We can also say it as a <b>mixed number</b>: 5/4 = <b>1 1/4</b> (one whole pizza AND 1 more slice).</p>
          <p>To change an improper fraction to a mixed number: ask "how many WHOLES fit?" 5/4 → four 4ths make 1 whole, so 5/4 = 1 1/4. ✨</p>`
      },
      'frac-learn-3': {
        title: 'Comparing fractions',
        html: `<p>Which is more: 3/8 of a candy bar or 5/8? Same size pieces — so <b>5/8 is more</b> (more pieces of the same size).</p>
          <p>Watch out! With <b>different</b> denominators it flips: 1/2 of a pizza is bigger than 1/8 of a pizza. A bigger bottom number means <b>smaller pieces</b>!</p>
          <p>Handy benchmarks: <b>1/2</b> is exactly half. If the top is half the bottom (like 5/10), the fraction equals 1/2. If top = bottom (like 6/6), it's 1 whole.</p>`
      }
    },
    activities: {
      'frac-quiz-basics': { type: 'quiz', title: 'Fraction Basics', questions: [
        { q: 'A pizza is cut into 4 equal slices. You eat 1 slice. What fraction did you eat?', choices: ['1/4', '1/3', '1/2', '3/4'], answer: 0, explain: '1 slice out of 4 equal slices = 1/4.' },
        { q: 'In the fraction 3/8, what does the 8 (bottom number) tell you?', choices: ['How many pieces you have', 'How many equal pieces the whole is cut into', 'How many pieces are left', 'How many people share it'], answer: 1, explain: 'The denominator tells how many equal parts make the whole.' },
        { q: '2 out of 5 equal parts are colored. What fraction is colored?', choices: ['5/2', '2/5', '1/5', '2/3'], answer: 1, explain: '2 colored parts out of 5 equal parts = 2/5.' },
        { q: 'What is the numerator in 7/10?', choices: ['7', '10', '3', '1'], answer: 0, explain: 'The numerator is the top number: 7.' },
        { q: 'You eat ALL 4 slices of a pizza cut into 4. What fraction did you eat?', choices: ['1/4', '4/4', '3/4', '1/3'], answer: 1, explain: '4 out of 4 parts = 1 whole.' },
        { q: 'Which of these is a proper fraction (less than 1 whole)?', choices: ['7/4', '9/2', '3/4', '6/3'], answer: 2, explain: 'In 3/4 the top is smaller than the bottom, so it is less than 1 whole.' },
        { q: 'A chocolate bar is cut into 8 equal pieces. You eat 3. What fraction is LEFT?', choices: ['3/8', '5/8', '8/3', '8/5'], answer: 1, explain: '8 pieces minus 3 eaten = 5 pieces left: 5/8.' },
        { q: 'A pizza is cut into 2 equal halves. What does the 2 tell you?', choices: ['How many pizzas', 'The whole is cut into 2 equal parts', 'How many you ate', 'Nothing'], answer: 1, explain: 'The denominator says the whole was cut into 2 equal parts.' },
        { q: 'A pizza is cut into 10 equal slices and nobody has eaten any. What fraction of pizza is there?', choices: ['10/10', '1/10', '10/1', '9/10'], answer: 0, explain: 'All 10 of 10 slices = the whole thing.' },
        { q: '1 out of 3 equal parts is shaded. What fraction is shaded?', choices: ['1/3', '3/1', '1/2', '3/3'], answer: 0, explain: '1 shaded part out of 3 equal parts = 1/3.' },
        { q: 'Max eats 2/6 of a cake. Nina eats 1/3 of the same cake. Who ate more?', choices: ['Max', 'Nina', 'They ate the same amount'], answer: 2, explain: '2/6 = 1/3 — two sixths of a cake IS one third! Equivalent fractions again.' },
        { q: 'Which fraction is NOT equal to one half?', choices: ['4/8', '5/10', '6/10', '2/4'], answer: 2, explain: '4/8, 5/10 and 2/4 are all exactly half. 6/10 = 3/5 — more than half!' },
        { q: 'A recipe needs 3/4 cup of sugar. You already put in 1/2 cup. How much MORE do you need?', choices: ['1/4 cup', '1/2 cup', '1/3 cup', '2/4 cup'], answer: 0, explain: '1/2 = 2/4. Two fourths plus one more fourth = 3/4. So 1/4 cup more.' },
        { q: 'Put in order from SMALLEST to largest: 5/8, 1/2, 3/8', choices: ['3/8, 1/2, 5/8', '1/2, 3/8, 5/8', '5/8, 1/2, 3/8'], answer: 0, explain: 'Eighths: 3/8 is less than 4/8 (= 1/2), which is less than 5/8!' },
        { q: 'A whole is 8/8. How many MORE eighths turn 5/8 into a whole?', choices: ['3', '5', '8', '13'], answer: 0, explain: '5 + 3 = 8: three more eighths!' },
        { q: 'Grandma\u2019s necklace is 1/3 red beads and the rest blue. What fraction is blue?', choices: ['2/3', '1/2', '1/3', '3/3'], answer: 0, explain: 'Whole = 3/3. 3/3 − 1/3 = 2/3 blue.' }
      ]},
      'frac-quiz-improper': { type: 'quiz', title: 'Improper Fractions & Mixed Numbers', questions: [
        { q: 'What is 7/4 as a mixed number?', choices: ['1 3/4', '7 1/4', '1 1/4', '2 3/4'], answer: 0, explain: '4/4 makes 1 whole, with 3/4 left over: 1 3/4.' },
        { q: 'What is 2 1/2 as an improper fraction?', choices: ['4/2', '5/2', '2/5', '3/2'], answer: 1, explain: '2 wholes = 4/2, plus 1/2 more = 5/2.' },
        { q: 'What is 11/3 as a mixed number?', choices: ['3 2/3', '2 3/3', '1 8/3', '3 1/3'], answer: 0, explain: '3/3+3/3+3/3 = 9/3 = 3 wholes, with 2/3 left: 3 2/3.' },
        { q: 'What is 10/5?', choices: ['5', '2', '1/2', '2 1/5'], answer: 1, explain: 'Five 5ths make 1 whole, so ten 5ths make 2 wholes.' },
        { q: 'What is 1 2/3 as an improper fraction?', choices: ['2/3', '3/3', '5/3', '6/3'], answer: 2, explain: '1 whole = 3/3, plus 2/3 = 5/3.' },
        { q: 'Is 9/8 more or less than 1 whole?', choices: ['Less than 1', 'More than 1', 'Exactly 1', 'You cannot tell'], answer: 1, explain: '8/8 would be 1 whole, and 9/8 is one piece MORE.' },
        { q: 'What is 5/2 as a mixed number?', choices: ['2 1/2', '1 2/5', '5 1/2', '2 5/2'], answer: 0, explain: '4/2 = 2 wholes, with 1/2 left: 2 1/2.' },
        { q: 'What is 7/3 as a mixed number?', choices: ['1 4/3', '2 1/3', '3 1/3', '2 3/3'], answer: 1, explain: '6/3 = 2 wholes, with 1/3 left: 2 1/3.' },
        { q: 'What is 2 1/4 as an improper fraction?', choices: ['4/8', '8/4', '9/4', '6/4'], answer: 2, explain: '2 wholes = 8/4, plus 1/4 = 9/4.' },
        { q: 'Which improper fraction equals exactly 3?', choices: ['3/4', '7/4', '12/4', '4/7'], answer: 2, explain: 'Twelve 4ths = three 4/4 wholes: 12/4 = 3.' },
        { q: 'How many 1/3 pieces make 2 whole pies?', choices: ['3', '5', '6', '2'], answer: 2, explain: 'Three thirds per whole, so 2 wholes = 6 thirds.' },
        { q: 'What is 17/5 as a mixed number?', choices: ['3 2/5', '2 7/5', '3 1/5', '1 12/5'], answer: 0, explain: '15/5 = 3 wholes, with 2/5 left: 3 2/5.' },
        { q: 'Jill walks 11/4 miles. Jack walks 2 1/2 miles. Who walked farther?', choices: ['Jill', 'Jack', 'Exactly the same'], answer: 1, explain: '11/4 = 2 3/4. Two and 3/4 miles beats two and a half!' }
      ]},
      'frac-quiz-compare': { type: 'quiz', title: 'Comparing Fractions', questions: [
        { q: 'Which is more candy: 3/8 of a bar or 5/8 of the same bar?', choices: ['3/8', '5/8', 'They are the same'], answer: 1, explain: 'Same size pieces — 5 pieces is more than 3.' },
        { q: 'Which is smaller: 2/3 or 1/3?', choices: ['2/3', '1/3', 'The same'], answer: 1, explain: 'Same size pieces — 1 piece is less than 2.' },
        { q: 'Which is bigger: 1/2 of a pizza or 1/8 of a pizza?', choices: ['1/2', '1/8', 'They are the same'], answer: 0, explain: 'Bigger bottom number = smaller pieces! 1/2 is much bigger than 1/8.' },
        { q: 'Which fraction is exactly 1 whole?', choices: ['6/6', '6/1', '1/6', '5/6'], answer: 0, explain: 'When top = bottom, you have the whole thing.' },
        { q: 'Which fraction is exactly one half?', choices: ['5/10', '5/9', '2/10', '10/5'], answer: 0, explain: '5 is half of 10, so 5/10 = 1/2.' },
        { q: 'Which is more: 6/8 or 3/8?', choices: ['6/8', '3/8', 'The same'], answer: 0, explain: 'Same size pieces — 6 is more than 3.' },
        { q: 'Which is smaller: 5/6 or 2/6?', choices: ['5/6', '2/6', 'The same'], answer: 1, explain: 'Same size pieces — 2 is less than 5.' },
        { q: 'Which is more: 1/2 or 3/4 of the same pizza?', choices: ['1/2', '3/4', 'The same'], answer: 1, explain: '3/4 is more than half; 1/2 is exactly half. So 3/4 wins!' },
        { q: 'Which fraction is MORE than 1 whole?', choices: ['3/4', '4/4', '1/4', '7/4'], answer: 3, explain: '7/4 is one whole plus 3/4 more — improper!' },
        { q: 'Which is more: 2/3 or 3/4?', choices: ['2/3', '3/4', 'They are equal'], answer: 1, explain: 'Both are one piece away from a whole — but fourths are smaller, so 3/4 is missing less. 3/4 wins!' },
        { q: 'Which fraction is greater than 1/2 but less than 1 whole?', choices: ['3/8', '5/8', '8/8', '1/4'], answer: 1, explain: 'Half of 8 is 4, so 5/8 is just over half — and less than 8/8.' },
        { q: 'Five friends share a candy bar equally. What fraction does each friend get?', choices: ['1/5', '1/4', '5/5', '1/2'], answer: 0, explain: 'One bar cut into 5 equal shares = 1/5 each.' }
      ]},
      'frac-match-equals': { type: 'match', title: 'Fraction Match-Up', instructions: 'Tap a fraction, then tap the one that equals it!', pairs: [
        ['1/2', '5/10'], ['2/3', '4/6'], ['1 whole', '8/8'], ['1/4', '2/8'], ['3/3', '1 whole pizza'], ['1/3', '2/6'], ['3/4', '6/8'], ['1/5', '2/10']
      ]},
      'frac-shade': { type: 'shade', title: 'Fraction Shading Studio', questions: [
        { shape: 'bar', parts: 2, shade: 1, label: '1/2' },
        { shape: 'circle', parts: 3, shade: 2, label: '2/3' },
        { shape: 'bar', parts: 8, shade: 3, label: '3/8' },
        { shape: 'circle', parts: 5, shade: 4, label: '4/5' },
        { shape: 'bar', parts: 6, shade: 1, label: '1/6' },
        { shape: 'circle', parts: 4, shade: 3, label: '3/4' },
        { shape: 'bar', parts: 10, shade: 7, label: '7/10' },
        { shape: 'circle', parts: 8, shade: 5, label: '5/8' }
      ]},
      'frac-shade-2': { type: 'shade', title: 'Shading Challenge', questions: [
        { shape: 'circle', parts: 6, shade: 1, label: '1/6' },
        { shape: 'bar', parts: 5, shade: 2, label: '2/5' },
        { shape: 'circle', parts: 10, shade: 5, label: '5/10 — exactly one half!' },
        { shape: 'bar', parts: 3, shade: 2, label: '2/3' },
        { shape: 'circle', parts: 8, shade: 4, label: '4/8 — what is that the same as?' },
        { shape: 'bar', parts: 4, shade: 4, label: '4/4 — the whole thing!' },
        { shape: 'circle', parts: 2, shade: 1, label: '1/2' },
        { shape: 'bar', parts: 8, shade: 5, label: '5/8' }
      ]},
      'frac-practice-test': { type: 'quiz', title: '🍕 Fractions Practice Test', practice: true, questions: [
        { q: 'Which fraction shows 3 parts shaded out of 8 equal parts?', choices: ['8/3', '3/8', '3/5', '11/8'], answer: 1, explain: 'Shaded parts on top, total parts on bottom: 3/8.' },
        { q: 'What is 9/4 as a mixed number?', choices: ['2 1/4', '1 5/4', '2 4/9', '1 1/4'], answer: 0, explain: '8/4 = 2 wholes, with 1/4 left: 2 1/4.' },
        { q: 'What is 3 1/2 as an improper fraction?', choices: ['6/2', '7/2', '3/2', '4/2'], answer: 1, explain: '3 wholes = 6/2, plus 1/2 = 7/2.' },
        { q: 'Which is more: 7/10 or 3/10?', choices: ['7/10', '3/10', 'The same'], answer: 0, explain: 'Same denominator — more tenths is more.' },
        { q: 'Which is more: 1/3 or 1/6?', choices: ['1/6', '1/3', 'The same'], answer: 1, explain: 'Thirds are bigger pieces than sixths, so 1/3 is more.' },
        { q: 'Which fraction equals 1 whole?', choices: ['4/4', '4/8', '8/4', '1/4'], answer: 0, explain: 'Top = bottom means the whole thing.' },
        { q: 'What is 6/2?', choices: ['3', '2/6', '2', '1/3'], answer: 0, explain: 'Two 2nds per whole... six 2nds make 3 wholes!' },
        { q: 'What is 8/3 as a mixed number?', choices: ['2 2/3', '3 2/3', '2 1/3', '1 5/3'], answer: 0, explain: '6/3 = 2 wholes, 2/3 left: 2 2/3.' },
        { q: 'Which is exactly one half?', choices: ['4/8', '4/6', '8/4', '2/8'], answer: 0, explain: '4 is half of 8, so 4/8 = 1/2.' },
        { q: 'Sara ate 2/4 of a sandwich. Ben ate 1/2 of the same kind. Who ate more?', choices: ['Sara', 'Ben', 'They ate the same amount'], answer: 2, explain: '2/4 = 1/2 — they ate the same!' },
        { q: 'Which is a proper fraction?', choices: ['5/3', '2/2', '1/5', '7/7'], answer: 2, explain: '1/5 is less than 1 whole; the others are 1 or more.' },
        { q: '10/4 = ?', choices: ['2 2/4', '1 6/4', '2 1/4', '4 10'], answer: 0, explain: '8/4 = 2 wholes, 2/4 left: 2 2/4.' }
      ]}
    }
  },

  /* ---------------- MATH: GEOMETRY (3.MG.4) — review ---------------- */
  geometry: {
    label: 'Geometry', icon: '🔷', color: '#4d9fff',
    learn: {
      'geo-learn-1': {
        title: 'Polygons',
        html: `<p>A <b>polygon</b> is a closed, flat shape with <b>straight sides</b>. A circle is NOT a polygon (no straight sides!).</p>
        <ul><li>Triangle = 3 sides</li><li>Quadrilateral = 4 sides (squares and rectangles are quadrilaterals!)</li><li>Pentagon = 5, Hexagon = 6, Octagon = 8</li></ul>
        <p>You can <b>combine</b> shapes (2 squares side by side make a rectangle) or <b>subdivide</b> them (cut a square in half to get 2 rectangles).</p>`
      }
    },
    activities: {
      'geo-quiz': { type: 'quiz', title: 'Polygon Power', questions: [
        { q: 'How many sides does a triangle have?', choices: ['3', '4', '5', '6'], answer: 0, explain: 'TRI means three — like tricycle!' },
        { q: 'Is a square a rectangle?', choices: ['Yes', 'No'], answer: 0, explain: 'A square has 4 sides and right angles, so it is a special rectangle.' },
        { q: 'How many sides does a pentagon have?', choices: ['4', '5', '6', '8'], answer: 1, explain: 'PENTA means five.' },
        { q: 'Which of these is NOT a polygon?', choices: ['Square', 'Triangle', 'Circle', 'Pentagon'], answer: 2, explain: 'A circle has no straight sides, so it is not a polygon.' },
        { q: 'How many sides does an octagon have?', choices: ['6', '7', '8', '10'], answer: 2, explain: 'OCT means eight — like octopus with 8 arms!' },
        { q: 'Two same-size squares pushed side by side make a…', choices: ['Triangle', 'Rectangle', 'Circle', 'Pentagon'], answer: 1, explain: 'Combining two squares makes a longer rectangle.' },
        { q: 'How many sides does a hexagon have?', choices: ['5', '6', '7', '8'], answer: 1, explain: 'HEX means six.' },
        { q: 'Cutting (subdividing) a square in half gives you two…', choices: ['Rectangles', 'Circles', 'Triangles only', 'Pentagons'], answer: 0, explain: 'Slice it straight down the middle: two rectangles!' },
        { q: 'Which polygon has the MOST sides?', choices: ['Pentagon', 'Hexagon', 'Octagon', 'Triangle'], answer: 2, explain: 'Octagon = 8 sides; hexagon = 6; pentagon = 5; triangle = 3.' },
        { q: 'A square is a special rectangle because…', choices: ['It has 4 right angles AND all sides equal', 'It has 3 sides', 'It is round', 'It has curved sides'], answer: 0, explain: 'A rectangle needs 4 right angles; the square adds equal sides — still a rectangle!' },
        { q: 'Which polygon has MORE sides than a hexagon?', choices: ['Triangle', 'Pentagon', 'Octagon', 'Rectangle'], answer: 2, explain: 'Octagon = 8 sides; a hexagon has only 6.' },
        { q: 'Which statement is TRUE?', choices: ['Every square is a rectangle, but not every rectangle is a square', 'Every rectangle is a square', 'No rectangle has right angles', 'Squares are not polygons'], answer: 0, explain: 'Squares have everything a rectangle needs, PLUS equal sides.' }
      ]}
    }
  },

  /* ---------------- SOCIAL STUDIES: ANCIENT EGYPT (SOL 3.4) ---------------- */
  egypt: {
    label: 'Ancient Egypt', icon: '🏺', color: '#e0b13a',
    learn: {
      'egy-learn-1': {
        title: 'The Gift of the Nile',
        html: `<p>Ancient Egypt was in <b>Africa</b>, in the <b>desert</b>. But a giant river ran right through it: the <b>Nile River</b> — the longest river in the world! It flows <b>north</b> into the Mediterranean Sea.</p>
        <p>Every year the Nile <b>flooded</b>. When the water dried down, it left dark, soggy-rich mud — perfect soil for farming. That is why Egyptians called Egypt <b>"the gift of the Nile."</b></p>
        <p>Without the river, Egypt would just be sand. With it: farms, food, and cities! 🌾</p>`
      },
      'egy-learn-2': {
        title: 'Pharaohs and Pyramids',
        html: `<p>Egypt was ruled by a king called a <b>pharaoh</b>. Egyptians believed the pharaoh was super-powerful — a god-king! Everyone followed the pharaoh's laws.</p>
        <p>When a pharaoh died, they were buried in a <b>pyramid</b> — a giant stone tomb. The Great Pyramid at <b>Giza</b> was built with over 2 MILLION stone blocks, moved and stacked by thousands of Egyptian workers. No trucks, no cranes — just clever math, ramps, ropes and muscle!</p>`
      },
      'egy-learn-3': {
        title: 'Daily Life in Egypt',
        html: `<p>Most Egyptians were <b>farmers</b>. After the flood, they planted wheat and barley in the rich mud. To water crops far from the river, they used a <b>shaduf</b> — a cool lever with a bucket on one end for scooping water.</p>
        <p>Only some Egyptians could read and write. Those kids went to special schools to become <b>scribes</b> — the writers and record-keepers. Scribes were very important people!</p>
        <p>Society was like a pyramid too: pharaoh at the top, then priests and nobles, then scribes and craftspeople, and farmers at the bottom.</p>`
      },
      'egy-learn-4': {
        title: 'Egyptian Inventions 🏆',
        html: `<p>Ancient Egyptians invented amazing things we still use ideas from today:</p>
        <ul><li><b>Hieroglyphics</b> — writing with picture symbols</li>
        <li><b>Papyrus</b> — "paper" made from a river reed</li>
        <li>A <b>365-day calendar</b> — 12 months of 30 days + 5 party days!</li>
        <li><b>Math and medicine</b> — they could stitch wounds and set broken bones</li></ul>
        <p>And when someone important died, they were made into a <b>mummy</b> — wrapped to preserve the body for the afterlife.</p>`
      }
    },
    activities: {
      'egypt-quiz-geo': { type: 'quiz', title: 'Egypt: Land of the River', questions: [
        { q: 'Ancient Egypt was on which continent?', choices: ['Asia', 'Africa', 'Europe', 'South America'], answer: 1, explain: 'Egypt is in the northeast corner of Africa.' },
        { q: 'What is the most important river in Egypt?', choices: ['Amazon', 'Mississippi', 'Nile', 'Danube'], answer: 2, explain: 'The Nile — the longest river in the world!' },
        { q: 'Most of Egypt is covered by…', choices: ['Rainforest', 'Desert', 'Ice', 'Mountains'], answer: 1, explain: 'Egypt is mostly the Sahara desert.' },
        { q: 'Why did Egyptians call their land "the gift of the Nile"?', choices: ['The river was fun for swimming', 'Boats were pretty', 'The flood left rich mud for farming', 'Fish were pets'], answer: 2, explain: 'The yearly flood left dark, rich soil for growing food.' },
        { q: 'Which sea is at the north end of the Nile?', choices: ['Mediterranean Sea', 'Pacific Ocean', 'Lake Erie', 'Red Sea'], answer: 0, explain: 'The Nile flows north into the Mediterranean Sea.' },
        { q: 'Which way does the Nile flow?', choices: ['From north to south', 'From south to north', 'In circles', 'East to west'], answer: 1, explain: 'Trick question! The Nile flows SOUTH to NORTH.' },
        { q: 'What made farming possible in Egypt’s desert?', choices: ['The Nile’s yearly flood', 'Rain storms', 'Snow', 'Windmills'], answer: 0, explain: 'The flood left rich mud — farming magic in a desert!' },
        { q: 'What did Egyptians use to travel and trade on the Nile?', choices: ['Boats', 'Camels only', 'Chariots on roads', 'Walking caravans'], answer: 0, explain: 'The Nile was Egypt’s highway — boats carried grain and goods.' },
        { q: 'How often did the Nile flood?', choices: ['Every week', 'Once a year', 'Every 10 years', 'Never'], answer: 1, explain: 'One big flood every year, like clockwork.' },
        { q: 'What color was the rich farm mud the flood left behind?', choices: ['Black (dark)', 'Pink', 'White', 'Blue'], answer: 0, explain: 'So dark and rich that Egyptians called their land "the black land".' }
      ]},
      'egypt-quiz-life': { type: 'quiz', title: 'Life in Ancient Egypt', questions: [
        { q: 'Who ruled Ancient Egypt?', choices: ['A president', 'A pharaoh', 'A queen bee', 'A mayor'], answer: 1, explain: 'The pharaoh was the king — Egyptians saw him as a god-king.' },
        { q: 'What were pyramids used for?', choices: ['Houses', 'Granaries', 'Tombs for pharaohs', 'Schools'], answer: 2, explain: 'Pyramids were giant stone tombs for dead pharaohs.' },
        { q: 'Who were the people who could read and write?', choices: ['Farmers', 'Scribes', 'Camels', 'Fishermen'], answer: 1, explain: 'Scribes went to school to be the writers and record-keepers.' },
        { q: 'What is a shaduf?', choices: ['A kind of boat', 'A tool for lifting water to the crops', 'A grain basket', 'A scribe\u2019s pen'], answer: 1, explain: 'A shaduf is a lever with a bucket for watering crops.' },
        { q: 'What did farmers do right after the Nile flooded?', choices: ['Planted crops in the rich mud', 'Harvested the wheat', 'Sold the water', 'Tore down the dykes'], answer: 0, explain: 'The wet, rich mud was perfect for planting wheat and barley.' },
        { q: 'The Great Pyramid at Giza was built by…', choices: ['Thousands of Egyptian workers', 'Workers dragged in from other lands', 'A small team of engineers', 'The pharaoh\u2019s family'], answer: 0, explain: 'Ramps, ropes, sleds and teamwork — mostly Egyptian farmers working in the flood season.' },
        { q: 'What did scribes usually write ON?', choices: ['Papyrus', 'Clay tablets', 'Stone walls only', 'Cloth scrolls'], answer: 0, explain: 'Papyrus — paper made from river reeds.' },
        { q: 'In Egyptian society, who was at the BOTTOM of the pyramid?', choices: ['Pharaoh', 'Farmers', 'Scribes', 'Cats'], answer: 1, explain: 'Farmers fed everyone — the base of the social pyramid.' },
        { q: 'What food did Egyptians make from their wheat?', choices: ['Bread', 'Cheese', 'Olives', 'Fish stew'], answer: 0, explain: 'Bread was the most important food in Ancient Egypt.' },
        { q: 'What statue with a lion’s body stands near the Great Pyramid?', choices: ['The Sphinx', 'The Great Lion of Cairo', 'A mummy statue', 'The Obelisk'], answer: 0, explain: 'The Sphinx — a lion with a pharaoh’s head!' },
        { q: 'Why was the shaduf SO important to Egyptian farmers?', choices: ['Their fields were away from the river and needed water brought to them', 'It was a fun ride', 'It made crops grow sweeter', 'It scared away birds'], answer: 0, explain: 'After the flood shrank back, fields far from the Nile still needed water — the shaduf brought it.' }
      ]},
      'egypt-match': { type: 'match', title: 'Egypt Word Match', instructions: 'Tap a word, then tap what it means!', pairs: [
        ['Hieroglyphics', 'Picture writing'], ['Papyrus', 'Paper from a reed'], ['Pharaoh', 'King of Egypt'], ['Shaduf', 'Water-lifting tool'], ['Scribe', 'Schooled writer'], ['Pyramid', 'Stone tomb'], ['Nile', 'Longest river'], ['Mummy', 'Wrapped for the afterlife'], ['Sphinx', 'Lion statue with a human head']
      ]},
      'egypt-practice-test': { type: 'quiz', title: '🏺 Egypt Practice Test', practice: true, questions: [
        { q: 'Papyrus was used to make…', choices: ['Paper', 'Bricks', 'Jewelry', 'Boats'], answer: 0, explain: 'Papyrus reeds were pressed into an early paper.' },
        { q: 'Egyptian picture-writing is called…', choices: ['Hieroglyphics', 'Cuneiform', 'Calligraphy', 'The alphabet'], answer: 0, explain: 'Hieroglyphics — writing with picture symbols. (Cuneiform was Mesopotamia!)' },
        { q: 'The Egyptian calendar had how many days?', choices: ['300', '362', '365', '400'], answer: 2, explain: '12 months of 30 days, plus 5 extra feast days = 365!' },
        { q: 'Why did Egyptians make mummies?', choices: ['To preserve the body for the afterlife', 'To show how rich they were', 'So the body could travel easily', 'To scare away grave robbers'], answer: 0, explain: 'They believed the body needed to be preserved for the afterlife.' },
        { q: 'Which crop did Egyptian farmers grow?', choices: ['Wheat and barley', 'Pineapples', 'Coffee', 'Cocoa beans'], answer: 0, explain: 'Wheat and barley grew well in the rich flood mud — bread was a staple food.' },
        { q: 'Egyptians called their rich, dark farm soil the "black land." Where did it come from?', choices: ['The desert', 'The Nile flood mud', 'Volcanoes', 'Rainbows'], answer: 1, explain: 'The yearly flood laid down dark, rich mud.' },
        { q: 'The most powerful person in Egypt was the…', choices: ['Farmer', 'Scribe', 'Pharaoh', 'Camel'], answer: 2, explain: 'The pharaoh ruled everything and everyone.' },
        { q: 'A shaduf helped farmers…', choices: ['Lift water to their crops', 'Grind wheat into flour', 'Carve stone blocks', 'Weave papyrus baskets'], answer: 0, explain: 'It is a lever with a bucket for moving river water.' },
        { q: 'The Great Pyramid is located at…', choices: ['Giza', 'Paris', 'Rome', 'Athens'], answer: 0, explain: 'The Great Pyramid stands at Giza, near Cairo.' },
        { q: 'Egypt is in the ____ of Africa.', choices: ['Northeast corner', 'Middle', 'Southern tip', 'It is not in Africa'], answer: 0, explain: 'Ancient Egypt sat in northeast Africa on the Nile.' }
      ]}
    }
  },

  /* ---------------- SCIENCE: ANIMAL ADAPTATIONS (SOL 3.4) — review ---------------- */
  adaptations: {
    label: 'Animal Adaptations', icon: '🦎', color: '#3fbf7f',
    learn: {
      'ada-learn-1': {
        title: 'How animals survive',
        html: `<p>An <b>adaptation</b> is a special feature or behavior that helps an animal survive in its home.</p>
        <p><b>Physical</b> adaptations are body parts: thick fur for the cold, a long tongue for reaching bugs, stripes for <b>camouflage</b> (blending in).</p>
        <p><b>Behavioral</b> adaptations are things animals DO: <b>migration</b> (traveling to warm places for winter), <b>hibernation</b> (a deep winter sleep), building nests.</p>
        <p>And <b>fossils</b>? Those are clues from long ago — they tell us what animals lived way back then and what their world was like. 🦴</p>`
      }
    },
    activities: {
      'ada-quiz': { type: 'quiz', title: 'Adaptation Safari', questions: [
        { q: 'A snowshoe rabbit\'s white winter coat helps it blend into snow. This is called…', choices: ['Camouflage', 'Migration', 'Hibernation', 'Vacation'], answer: 0, explain: 'Camouflage means blending in with your surroundings.' },
        { q: 'Geese flying south for the winter is called…', choices: ['Hibernation', 'Migration', 'Camouflage', 'Adaptation'], answer: 1, explain: 'Migration is traveling to a warmer place for a season.' },
        { q: 'A bear sleeping deeply all winter is…', choices: ['Migrating', 'Hibernating', 'Camouflaging', 'Swept by the wind'], answer: 1, explain: 'Hibernation is a long, deep sleep to save energy in winter.' },
        { q: 'Which is a PHYSICAL adaptation?', choices: ['Building a nest', 'Thick fur', 'Moving to a warmer place', 'Singing at dawn'], answer: 1, explain: 'Thick fur is a body feature — physical. The others are behaviors.' },
        { q: 'Fossils teach us about…', choices: ['What lived long ago', 'Next year\'s weather', 'Which animals can fly today', 'What the sun is made of'], answer: 0, explain: 'Fossils are clues about plants and animals from long ago.' },
        { q: 'A chameleon changing color to hide is an example of…', choices: ['Camouflage', 'Migration', 'Hibernation', 'Singing'], answer: 0, explain: 'Changing to blend in = camouflage.' },
        { q: 'Why do arctic animals like polar bears have thick fur?', choices: ['To stay warm', 'To look pretty', 'To swim faster', 'To store snacks'], answer: 0, explain: 'Thick fur is a physical adaptation for the cold.' },
        { q: 'An owl’s amazing night vision helps it…', choices: ['Hunt at night', 'See in color', 'Fly silently', 'Stay warm'], answer: 0, explain: 'A body feature that helps it survive — an adaptation!' },
        { q: 'A camel can walk for days in the desert with very little water. This ability is…', choices: ['A physical adaptation', 'A behavioral adaptation', 'Migration', 'Hibernation'], answer: 0, explain: 'Its body is BUILT to store energy and water — physical!' }
      ]},
      'ada-match': { type: 'match', title: 'Physical or Behavioral?', instructions: 'Tap an adaptation, then tap its type!', pairs: [
        ['Thick fur', 'Physical'], ['Migration', 'Behavioral'], ['Camouflage coloring', 'Physical'], ['Hibernation', 'Behavioral'], ['Building a nest', 'Behavioral'], ['Long sticky tongue', 'Physical']
      ]}
    }
  },

  /* ---------------- LANGUAGE ARTS (Benchmark Unit 3) ---------------- */
  ela: {
    label: 'Language Arts', icon: '📚', color: '#a05ce6',
    learn: {
      'ela-learn-vocab': {
        title: 'Voting & Rights Words',
        html: `<p>This week's words are about <b>government and fairness</b>:</p>
        <ul><li><b>vote</b> — to make a choice (like picking a class president!)</li>
        <li><b>suffrage</b> — the RIGHT to vote</li><li><b>poll</b> — the place where people vote</li>
        <li><b>amendment</b> — a change to the Constitution</li><li><b>monument</b> — a statue or building that honors someone</li>
        <li><b>taxes</b> — money people pay the government</li><li><b>union</b> — people joined together as one</li>
        <li><b>denied</b> — told "no"</li></ul>`
      },
      'ela-learn-pronouns': {
        title: 'Pronouns: word stand-ins',
        html: `<p>Saying "Maria… Maria… Maria" sounds silly. So we swap in a <b>pronoun</b>: "Maria lost her book. <b>She</b> bought a new one."</p>
        <p>Pronouns: <b>he, she, it, they, we, I</b> — and <b>his, her, its, their, our</b> for showing whose.</p>
        <p><b>Golden rule:</b> the pronoun must match its noun! One girl → <b>she</b>. Two dogs → <b>they</b>. "The dogs wagged <b>their</b> tails." 🐕🐕</p>`
      },
      'ela-learn-pov': {
        title: 'Who is telling the story?',
        html: `<p>Every story has a <b>narrator</b> — the person telling it. And here's the big idea: <b>different people can see the same event differently!</b></p>
        <ul><li><b>First person</b> — a character tells it. Look for <b>I, me, my</b>. ("I lost my kite and felt sad.")</li>
        <li><b>Third person</b> — someone outside tells it. Look for <b>he, she, they, names</b>. ("Mia lost her kite and felt sad.")</li></ul>
        <p>Two friends watch the same soccer game, but one says it was exciting and one says it was too long. Same game — <b>different points of view</b>! Good readers ask: whose eyes am I seeing through? 👀</p>`
      },
      'ela-learn-races': {
        title: 'The R.A.C.E.S. writing plan',
        html: `<p>When you answer a reading question in writing, use <b>R.A.C.E.S.</b>:</p>
        <ul><li><b>R</b>estate the question</li><li><b>A</b>nswer it</li><li><b>C</b>ite proof from the text</li><li><b>E</b>xplain your proof</li><li><b>S</b>ummarize</li></ul>
        <p>Example: <i>Why did Rosa Parks refuse to give up her seat?</i> "Rosa Parks refused because she believed the unfair law was wrong. The text says she was tired of being treated differently…" See? R, A, C, E! ✍️</p>`
      }
    },
    activities: {
      'ela-vocab-match': { type: 'match', title: 'Vocab Match (Unit 4)', instructions: 'Tap a word, then tap its meaning!', pairs: [
        ['furious', 'very, very angry'], ['hubbub', 'noisy confusion'], ['ridiculous', 'silly, makes no sense'], ['motionless', 'perfectly still'], ['recall', 'to remember'], ['resume', 'to start again'], ['spoiled', 'ruined'], ['adventurous', 'loves excitement and risks'], ['accused', 'said someone did wrong'], ['tropical', 'hot and steamy like a jungle']
      ]},
      'ela-vocab-quiz': { type: 'quiz', title: 'Vocab Pop Quiz (Unit 4)', questions: [
        { q: 'The classroom was full of ___ when the goat walked in!', choices: ['hubbub', 'seedlings', 'flippers', 'stares'], answer: 0, explain: 'Hubbub — noisy confusion!' },
        { q: 'Dad was ___ when the vase broke: red-faced and shouting!', choices: ['furious', 'motionless', 'promising', 'confused'], answer: 0, explain: 'Furious = very, very angry.' },
        { q: 'The movie was so boring that it was ___.', choices: ['ridiculous', 'tropical', 'involved', 'recalled'], answer: 0, explain: 'Ridiculous — so silly it makes no sense.' },
        { q: 'The frog sat ___ on the lily pad, not moving a muscle.', choices: ['motionless', 'furious', 'adventurous', 'spoiled'], answer: 0, explain: 'Motionless = perfectly still.' },
        { q: 'Penguins have ___ instead of wings for swimming — like little flippers!', choices: ['flippers', 'seedlings', 'tolls', 'stares'], answer: 0, explain: 'Flippers help them zoom through water.' },
        { q: 'The rain ___ our beach day — it was ruined.', choices: ['spoiled', 'resumed', 'recalled', 'accused'], answer: 0, explain: 'Spoiled means ruined.' },
        { q: 'Palm trees and steamy weather are ___ places.', choices: ['tropical', 'ridiculous', 'involved', 'confused'], answer: 0, explain: 'Tropical = hot and steamy like the jungle.' },
        { q: 'She stopped, then ___ reading from page one again.', choices: ['resumed', 'accused', 'spoiled', 'stared'], answer: 0, explain: 'Resume = start again after stopping.' },
        { q: 'The mystery movie ___ us — nobody guessed the ending!', choices: ['confused', 'resumed', 'spoiled', 'recalled'], answer: 0, explain: 'Confused — we could not figure it out!' },
        { q: 'The teacher ___ the whole class of leaving the door open.', choices: ['accused', 'recalled', 'resumed', 'stared'], answer: 0, explain: 'Accused = said they did something wrong.' },
        { q: 'The tiny ___ in the greenhouse will grow into tall trees one day.', choices: ['seedlings', 'flippers', 'hubbubs', 'tolls'], answer: 0, explain: 'Seedlings are baby plants.' },
        { q: 'Ben is so ___ — he always wants to try new and exciting things!', choices: ['adventurous', 'motionless', 'confused', 'spoiled'], answer: 0, explain: 'Adventurous = excited for adventure.' },
        { q: 'The whole family got ___ in planning the surprise party.', choices: ['involved', 'motionless', 'tropical', 'furious'], answer: 0, explain: 'Involved = taking part in it.' }
      ]},
      'ela-pronoun-quiz': { type: 'quiz', title: 'Pronoun Practice', questions: [
        { q: 'Maria lost ___ book.', choices: ['her', 'their', 'its', 'our'], answer: 0, explain: 'One girl → her.' },
        { q: 'The dogs wagged ___ tails.', choices: ['its', 'their', 'his', 'her'], answer: 1, explain: 'More than one dog → their.' },
        { q: 'Ms. Lee is kind. ___ helps us every day.', choices: ['He', 'She', 'They', 'It'], answer: 1, explain: 'One person (Ms. Lee) → She.' },
        { q: 'Sam and I finished ___ project.', choices: ['our', 'their', 'his', 'my'], answer: 0, explain: 'Sam AND I = we → our.' },
        { q: 'Each of the boys brought ___ lunch.', choices: ['their', 'his', 'them', 'they'], answer: 1, explain: '"Each of the boys" means one boy at a time → his.' },
        { q: 'The cat licked ___ paws.', choices: ['its', 'their', 'our', 'his'], answer: 0, explain: 'One animal → its.' },
        { q: 'The flowers are beautiful. Do you smell ___?', choices: ['it', 'them', 'him', 'us'], answer: 1, explain: 'Many flowers → them.' },
        { q: 'My friends and ___ studied together.', choices: ['me', 'I', 'they', 'us'], answer: 1, explain: 'My friends and I = we did it together.' },
        { q: 'The puppies chased ___ tails.', choices: ['its', 'their', 'her', 'his'], answer: 1, explain: 'More than one puppy → their.' },
        { q: 'The team wore ___ matching jerseys.', choices: ['its', 'their', 'his', 'them'], answer: 1, explain: 'A team is many people acting together → their.' }
      ]},
      'ela-tense-quiz': { type: 'quiz', title: 'Verb Tense Time Machine', questions: [
        { q: 'What is the past tense of "run"?', choices: ['runned', 'ran', 'running', 'will run'], answer: 1, explain: 'Irregular verb: run → ran.' },
        { q: '"Tomorrow I ___ my grandma." Which fits?', choices: ['will visit', 'visited', 'am visiting', 'visit'], answer: 0, explain: '"Tomorrow" needs future tense: will visit.' },
        { q: 'Which sentence is in the PAST tense?', choices: ['She sings.', 'She sang.', 'She will sing.', 'She is singing.'], answer: 1, explain: '"Sang" already happened — past tense.' },
        { q: 'What is the past tense of "fly"?', choices: ['flied', 'flew', 'flying', 'will fly'], answer: 1, explain: 'Irregular: fly → flew.' },
        { q: 'To make "play" future tense, you add…', choices: ['"will" before it', '"-ed" after it', '"ing" after it', '"did" before it'], answer: 0, explain: 'Will + verb = future: will play.' },
        { q: 'What is the past tense of "eat"?', choices: ['eated', 'ate', 'eating', 'will eat'], answer: 1, explain: 'Irregular: eat → ate.' },
        { q: 'What is the past tense of "go"?', choices: ['goed', 'gone', 'went', 'going'], answer: 2, explain: 'Irregular: go → went.' },
        { q: '"Tomorrow we will review." Which tense is that?', choices: ['Past', 'Present', 'Future'], answer: 2, explain: '"Will review" happens in the future.' }
      ]},
      'ela-super-quiz': { type: 'quiz', title: 'Superlative Showdown', questions: [
        { q: 'Tom is tall. Maya is taller. Dee is the ___ of all three!', choices: ['tallest', 'taller', 'tall'], answer: 0, explain: 'Comparing THREE or more people? Add -est: tallest.' },
        { q: 'happy → happiest. What changed?', choices: ['The -y became -i before -est', 'It got a new letter s', 'Nothing', 'It doubled'], answer: 0, explain: 'Adjectives ending in -y: change y to i, then add -est: happiest!' },
        { q: 'big → the biggest. What happened to the g?', choices: ['It doubled: biggest', 'It disappeared', 'It became j', 'Nothing'], answer: 0, explain: 'Short word, one vowel + one consonant: double the last letter — biggest!' },
        { q: 'Which is correct: "This is the ___ movie ever!"?', choices: ['most exciting', 'excitingest', 'more exciting than anything'], answer: 0, explain: 'Long adjectives use MOST instead of -est: most exciting.' },
        { q: 'complete the superlative: easy → ___', choices: ['easiest', 'easyest', 'more easy'], answer: 0, explain: 'easy ends in -y: change to i, add -est: easiest.' },
        { q: 'Mount Everest is the ___ mountain on Earth.', choices: ['highest', 'higher', 'high'], answer: 0, explain: 'One mountain on top of ALL — highest!' },
        { q: 'funny → the ___ joke ever', choices: ['funniest', 'funnyest', 'more funny'], answer: 0, explain: 'Drop the y, add -iest: funniest.' },
        { q: 'Yesterday was hot, but today is ___. ( TWO days being compared)', choices: ['hotter', 'hottest', 'most hot'], answer: 0, explain: 'Comparing TWO things = -er: hotter. -est needs three or more!' },
        { q: 'Of all the cakes at the fair, grandma\u2019s was the ___.', choices: ['tastiest', 'tastier', 'tasty'], answer: 0, explain: 'Three or more cakes compared → tastiest!' }
      ]},
      'ela-spelling-quiz': { type: 'quiz', title: 'Vowel Team Spelling Bee', questions: [
        { q: 'Which spelling is correct?', choices: ['booth', 'bothe', 'bouht'], answer: 0, explain: 'oo vowel team: b-oo-th.' },
        { q: 'Which spelling is correct?', choices: ['couch', 'cowch', 'couche'], answer: 0, explain: 'ou vowel team: c-ou-ch.' },
        { q: 'Which spelling is correct?', choices: ['toilet', 'toylat', 'toylet'], answer: 0, explain: 'oi vowel team: t-oi-let.' },
        { q: 'Which spelling is correct?', choices: ['protein', 'protean', 'proteene'], answer: 0, explain: 'Surprise team ei: prot-ei-n!' },
        { q: 'Which spelling is correct?', choices: ['oatmeal', 'otmeal', 'oatmeel'], answer: 0, explain: 'oa vowel team: o-a-t.' },
        { q: 'Which spelling is correct?', choices: ['groan', 'growne', 'groan', 'grone'], answer: 0, explain: 'groan (to moan) uses oa; grown (grew) uses ow!' },
        { q: 'Which spelling is correct? "Grandpa is still young at ___."', choices: ['youth', 'yowth', 'youghth'], answer: 0, explain: 'youth: y-ou-th.' },
        { q: 'Which spelling is correct? "After the race she was ___."', choices: ['exhausted', 'exausted', 'exhosted'], answer: 0, explain: 'ex-haust-ed — remember the silent h!' },
        { q: 'Which spelling is correct? "She marked the page with a ___."', choices: ['highlighter', 'hiliter', 'highlightor'], answer: 0, explain: 'high + light + er: highlighter.' }
      ]},
      'ela-pov-quiz': { type: 'quiz', title: 'Spot the Storyteller', questions: [
        { q: '"I grabbed my backpack and ran for the bus." Who is telling this?', choices: ['A character in the story (first person)', 'Someone outside the story (third person)', 'The bus driver'], answer: 0, explain: '"I" and "my" mean a character is telling it — first person.' },
        { q: '"Ben forgot his homework at home." Who is telling this?', choices: ['A character (first person)', 'Someone outside (third person)', 'The homework'], answer: 1, explain: 'No "I" — an outside narrator tells about Ben: third person.' },
        { q: 'Which words are clues for FIRST person?', choices: ['I, me, my', 'He, she, they', 'Once upon a time'], answer: 0, explain: 'I, me, my — the narrator is IN the story.' },
        { q: 'Two kids watch the same magic show. One loved it, one was bored. Why do they see it differently?', choices: ['They have different points of view', 'There were two shows', 'Magic is not real', 'One was asleep'], answer: 0, explain: 'Same event, different points of view — that\u2019s Unit 4\u2019s big question!' },
        { q: '"We planted seeds and watched them grow." Who is telling this?', choices: ['A character (first person)', 'Someone outside (third person)'], answer: 0, explain: '"We" and "our" style words = first person narrator.' },
        { q: 'A story says "Lily was nervous, but Sam was excited." What does this show?', choices: ['They felt differently about the same thing', 'Lily was wrong', 'Sam was wrong', 'They were at different events'], answer: 0, explain: 'Same moment, different feelings — comparing points of view!' },
        { q: 'A story says: "I was furious. Sam, meanwhile, thought the whole thing was hilarious." What do we learn?', choices: ['Two characters saw the same event differently', 'Sam started the fire', 'The narrator is Sam', 'Nothing happened'], answer: 0, explain: 'One event, two very different points of view — the heart of Unit 4!' },
        { q: 'Which sentence is told in THIRD person?', choices: ['I love pizza.', 'She loves pizza.', 'We love pizza.'], answer: 1, explain: 'Third person points AT someone: she, he, they.' }
      ]}
    }
  },

  /* ---------------- PHONICS (UFLI 124–127) ---------------- */
  phonics: {
    label: 'Word Power', icon: '🔤', color: '#f25c8a',
    learn: {
      'ph-learn-suffix': {
        title: 'Suffixes: -ness, -ment, -able, -ible',
        html: `<p>A <b>suffix</b> is letters added to the END of a word that change its meaning:</p>
        <ul><li><b>-ness</b> = the state of being (kind → kindness)</li>
        <li><b>-ment</b> = the result of doing (pay → payment)</li>
        <li><b>-able / -ible</b> = able to be (fix → fixable, collect → collectible)</li></ul>
        <p>dark + ness = <b>darkness</b> (the state of being dark!) 🌙</p>`
      },
      'ph-learn-prefix': {
        title: 'Prefixes: uni-, bi-, tri-',
        html: `<p>A <b>prefix</b> is letters added to the START of a word. Number prefixes:</p>
        <ul><li><b>uni-</b> = one (uniform: everyone wears ONE look)</li>
        <li><b>bi-</b> = two (bicycle: TWO wheels)</li>
        <li><b>tri-</b> = three (triangle: THREE sides, triceratops: THREE horns!)</li></ul>`
      }
    },
    activities: {
      'ph-suffix-match': { type: 'match', title: 'Suffix Match', instructions: 'Tap a word, then tap what it means!', pairs: [
        ['kindness', 'being kind'], ['payment', 'the paying'], ['readable', 'able to be read'], ['darkness', 'being dark'], ['enjoyment', 'the fun you feel'], ['accessible', 'able to be reached'], ['sweetness', 'being sweet'], ['collectible', 'able to be collected'], ['amazement', 'great surprise']
      ]},
      'ph-suffix-quiz': { type: 'quiz', title: 'Suffix Snap', questions: [
        { q: 'Which suffix means "the state of being"?', choices: ['-ment', '-ness', '-able', 'uni-'], answer: 1, explain: '-ness: kind → kindness.' },
        { q: 'fix + able = ?', choices: ['fixable', 'fixible', 'fixness', 'fixment'], answer: 0, explain: 'Able to be fixed = fixable.' },
        { q: 'Which word means "the result of paying"?', choices: ['payable', 'payness', 'payment', 'payable'], answer: 2, explain: 'pay + -ment = payment.' },
        { q: 'Which is spelled correctly?', choices: ['collectable only', 'collectible', 'collectness', 'collectment'], answer: 1, explain: 'collect + -ible = collectible.' },
        { q: 'dark + ness = the state of being dark. What is "sweetness"?', choices: ['The state of being sweet', 'A sweet candy', 'Very sour', 'Able to be sweet'], answer: 0, explain: 'sweet + -ness = the state of being sweet.' },
        { q: 'wash + able = ?', choices: ['washable', 'washness', 'washment', 'washible'], answer: 0, explain: 'Able to be washed = washable.' },
        { q: 'Which word means "the state of being sick"?', choices: ['sickment', 'sickness', 'sickable', 'sick'], answer: 1, explain: 'sick + -ness = sickness.' },
        { q: 'commit + ment = ?', choices: ['commitable', 'commitness', 'commitment', 'commit'], answer: 2, explain: 'The result of committing = commitment.' },
        { q: 'Complete it: "That plan is not work___" (it cannot be done).', choices: ['-able → workable', '-ness → workness', '-ment → workment'], answer: 0, explain: 'Able to be worked = workable.' },
        { q: 'A "readable" book is one you can…', choices: ['read easily', 'read again and again only', 'not read', 'eat'], answer: 0, explain: 'read + -able = able to be read.' },
        { q: 'Which word means "without any sound"? sound + -less', choices: ['soundless', 'soundment', 'soundable', 'soundness'], answer: 0, explain: '-less = WITHOUT: soundless!' },
        { q: 'A BICENTENNIAL celebrates how many years?', choices: ['200', '2', '100', '300'], answer: 0, explain: 'bi- (two) + cent (hundred) = 200 years!' },
        { q: 'universe = uni + verse. The universe is…', choices: ['ONE whole of everything', 'Two worlds', 'Three worlds'], answer: 0, explain: 'uni- = one!' }
      ]},
      'ph-prefix-quiz': { type: 'quiz', title: 'Prefix Pop', questions: [
        { q: 'How many wheels does a BICYCLE have?', choices: ['One', 'Two', 'Three', 'Ten'], answer: 1, explain: 'bi- means two!' },
        { q: 'How many sides does a TRIANGLE have?', choices: ['Two', 'Three', 'Four', 'One'], answer: 1, explain: 'tri- means three!' },
        { q: 'Everyone in the team wears a UNIFORM so they all look like…', choices: ['One group', 'Two groups', 'Three groups'], answer: 0, explain: 'uni- means one — one look for all.' },
        { q: 'A TRICERATOPS is famous for its three…', choices: ['Tails', 'Horns', 'Legs'], answer: 1, explain: 'tri- = three horns!' },
        { q: 'A UNICYCLE has how many wheels?', choices: ['One', 'Two', 'Three'], answer: 0, explain: 'uni- = one.' },
        { q: 'A TRICYCLE has how many wheels?', choices: ['One', 'Two', 'Three'], answer: 2, explain: 'tri- = three!' },
        { q: 'BIMONTHLY means happening every ___ months.', choices: ['one', 'two', 'three'], answer: 1, explain: 'bi- = two.' },
        { q: 'A UNICORN has one ___!', choices: ['horn', 'eye', 'tail'], answer: 0, explain: 'uni- = one horn!' },
        { q: 'A TRIPOD stands on ___ legs.', choices: ['one', 'two', 'three'], answer: 2, explain: 'tri- = three legs holds a camera steady!' },
        { q: 'Which of these is ONE of something?', choices: ['unicorn', 'bicycle', 'tricycle', 'triangle'], answer: 0, explain: 'uni- = one (horn). The others are two (bi-) or three (tri-).' }
      ]}
    }
  },

  /* ---------------- SCIENCE: WATER CYCLE (SOL 3.7) ---------------- */
  watercycle: {
    label: 'Water Cycle', icon: '💧', color: '#2fa8e0',
    learn: {
      'wc-learn-1': {
        title: 'Water, water everywhere!',
        html: `<p>Water covers most of Earth — and almost all of it is in the <b>oceans</b> (salty water!).</p>
        <p>A <b>reservoir</b> is a place where water is stored: oceans, lakes, rivers, ponds, and even water hidden underground! 🌊</p>
        <p>Living things need fresh water to survive, so we take care of our rivers, lakes, and groundwater.</p>`
      },
      'wc-learn-2': {
        title: 'The Water Cycle: water\u2019s big adventure',
        html: `<p>Earth never runs out of water because it <b>recycles</b> it — round and round, forever. That\u2019s the <b>water cycle</b>:</p>
        <ul><li><b>Evaporation</b> — the sun heats water, and it turns into an invisible vapor that floats up like steam ☀️</li>
        <li><b>Condensation</b> — high in the cold sky, vapor cools into tiny drops that make <b>clouds</b> ☁️</li>
        <li><b>Precipitation</b> — drops get heavy and fall as <b>rain, snow, sleet, or hail</b> 🌧️</li>
        <li><b>Collection</b> — water runs off into rivers, lakes, oceans, and groundwater — back to the reservoirs!</li></ul>
        <p>Then… it all starts again. Round and round!</p>`
      },
      'wc-learn-3': {
        title: 'The sun is the boss',
        html: `<p>What makes the whole water cycle go? <b>THE SUN!</b> Its energy heats the water so it can evaporate. No sun = no cycle!</p>
        <p>Water is important to all life on Earth — plants, animals, and people. The same water a dinosaur drank long ago might be in YOUR glass today. That\u2019s the water cycle for you! 🦕🥛</p>`
      }
    },
    activities: {
      'wc-quiz-1': { type: 'quiz', title: 'Water Wonders', questions: [
        { q: 'What is a reservoir?', choices: ['A place where water is stored', 'A kind of cloud', 'A water slide', 'A storm'], answer: 0, explain: 'Oceans, lakes, rivers, ponds and groundwater are all reservoirs.' },
        { q: 'Where is most of Earth\u2019s water?', choices: ['In the salty oceans', 'In puddles', 'In swimming pools', 'In your water bottle'], answer: 0, explain: 'Oceans hold almost all of Earth\u2019s water — and it\u2019s salty!' },
        { q: 'What makes evaporation happen?', choices: ['The sun\u2019s energy heating the water', 'The moon pulling on it', 'Wind chills', 'Clouds squeezing'], answer: 0, explain: 'The sun heats water into invisible vapor — that\u2019s the engine of the cycle.' },
        { q: 'When water vapor cools into tiny drops, that makes…', choices: ['Clouds (condensation)', 'Oceans', 'Lightning', 'Rainbows'], answer: 0, explain: 'Condensation: vapor cools high in the sky and forms clouds.' },
        { q: 'Which of these is precipitation?', choices: ['Rain, snow, sleet, and hail', 'Clouds and fog', 'Steam from a kettle', 'A river'], answer: 0, explain: 'Precipitation is water FALLING from clouds.' },
        { q: 'After it rains, where does runoff water collect?', choices: ['Rivers, lakes, oceans and groundwater', 'Inside clouds', 'In the sun', 'Nowhere'], answer: 0, explain: 'Runoff flows back into reservoirs — and the cycle starts again!' },
        { q: 'Why is it called a CYCLE?', choices: ['It goes round and round, never stopping', 'It rides a bicycle', 'It happens once', 'It is a circle shape'], answer: 0, explain: 'Water keeps repeating the same steps forever — a cycle!' },
        { q: 'Which step comes FIRST in the water cycle?', choices: ['Evaporation', 'Precipitation', 'Collection', 'Condensation'], answer: 0, explain: 'The sun evaporates water first; it falls and collects after.' },
        { q: 'A raindrop lands on a mountain and flows down to the sea. Which TWO steps is it doing?', choices: ['Precipitation then collection', 'Evaporation then condensation', 'Collection then precipitation', 'Condensation then evaporation'], answer: 0, explain: 'Falling = precipitation; flowing to the sea = collection (runoff).' },
        { q: 'You see dew drops on the grass early in the morning. Which step made them?', choices: ['Condensation', 'Evaporation', 'Precipitation', 'Collection'], answer: 0, explain: 'Overnight, vapor cooled into tiny liquid drops — condensation!' }
      ]},
      'wc-quiz-2': { type: 'quiz', title: 'Cycle Challenge', questions: [
        { q: 'A puddle disappears on a sunny day. What happened?', choices: ['It evaporated', 'It hid', 'It froze', 'It rained'], answer: 0, explain: 'The sun evaporated the puddle into vapor.' },
        { q: 'Water vapor is…', choices: ['An invisible gas', 'Tiny fish', 'Ice cubes', 'Salt water'], answer: 0, explain: 'Evaporated water floats up as invisible vapor — you can\u2019t see it!' },
        { q: 'What is groundwater?', choices: ['Water hidden underground', 'Water on the ground after rain only', 'A water park', 'Ground-up ice'], answer: 0, explain: 'Water soaks into the soil and rocks — another reservoir!' },
        { q: 'Why does water matter to living things?', choices: ['All plants, animals and people need it to live', 'It makes candy', 'Only fish need it', 'It doesn\u2019t matter'], answer: 0, explain: 'Water is important to all life on Earth.' },
        { q: 'You see fog on a cold morning. That\u2019s water vapor…', choices: ['Condensing into tiny drops', 'Evaporating', 'Freezing solid', 'Disappearing'], answer: 0, explain: 'Condensation you can SEE — tiny drops hanging in the air.' },
        { q: 'What powers (drives) the whole water cycle?', choices: ['The energy of the sun', 'The wind', 'Trains', 'The water itself'], answer: 0, explain: 'The sun\u2019s energy heats water and keeps the cycle spinning.' },
        { q: 'Snow, sleet and hail are all types of…', choices: ['Precipitation', 'Evaporation', 'Condensation', 'Reservoirs'], answer: 0, explain: 'Anything that falls from clouds is precipitation.' },
        { q: 'Where did the water in your glass MAYBE come from long ago?', choices: ['A dinosaur drank the same water — Earth recycles it!', 'It was made in a factory long ago', 'Water is brand new each day', 'It came from space'], answer: 0, explain: 'Earth\u2019s water keeps recycling — the same water, round and round for millions of years!' },
        { q: 'Why do clouds form HIGH in the sky instead of near the ground?', choices: ['Vapor rises and then cools high up, so condensation happens there', 'Clouds are too heavy to be low', 'Rain pushes them up', 'The sun paints them there'], answer: 0, explain: 'Warm vapor rises until cold air turns it into drops — that\u2019s condensation, up high.' },
        { q: 'What would need to happen for ocean water to become rain?', choices: ['Evaporate, then condense into clouds, then fall', 'Freeze first', 'Nothing — oceans are already rain', 'It must flow to a river first'], answer: 0, explain: 'Even salty ocean water evaporates (the salt stays behind!), condenses, then falls as fresh rain.' },
        { q: 'Rain soaks into the ground and becomes…', choices: ['Groundwater', 'Vapor', 'A cloud', 'Evaporation'], answer: 0, explain: 'Soaked-in water = groundwater — another reservoir.' },
        { q: 'Why does the water cycle have no beginning or end?', choices: ['It is a cycle — each step leads to the next, forever', 'Nobody knows where it starts', 'It happens too fast', 'It only runs on Sundays'], answer: 0, explain: 'Collection leads to evaporation leads to condensation… round and round!' }
      ]},
      'wc-match': { type: 'match', title: 'Cycle Word Match', instructions: 'Tap a word, then tap what it means!', pairs: [
        ['Evaporation', 'Sun turns water to vapor'], ['Condensation', 'Vapor makes clouds'], ['Precipitation', 'Rain, snow, sleet, hail'], ['Reservoir', 'Place water is stored'], ['Runoff', 'Water flowing to rivers'], ['Groundwater', 'Water under the ground']
      ]},
      'wc-practice-test': { type: 'quiz', title: '💧 Water Cycle Practice Test', practice: true, questions: [
        { q: 'Put in order: what happens after condensation?', choices: ['Precipitation falls', 'Evaporation starts', 'The sun comes out', 'Water collects in oceans first'], answer: 0, explain: 'Condensation (clouds) → precipitation (falls).'},
        { q: 'The sun\u2019s energy causes…', choices: ['Evaporation', 'Condensation', 'Groundwater', 'Reservoirs'], answer: 0, explain: 'Sun heats water → evaporation.' },
        { q: 'Oceans, lakes and rivers are all…', choices: ['Reservoirs', 'Precipitation', 'Vapor', 'Clouds'], answer: 0, explain: 'Places water is stored = reservoirs.' },
        { q: 'Vapor rises, cools, and turns into drops. This is…', choices: ['Condensation', 'Evaporation', 'Runoff', 'Collection'], answer: 0, explain: 'Cooling vapor condenses into cloud drops.' },
        { q: 'Rain falling from a cloud is…', choices: ['Precipitation', 'Condensation', 'Evaporation', 'A reservoir'], answer: 0, explain: 'Falling water = precipitation.' },
        { q: 'Water flowing off land into rivers is called…', choices: ['Runoff', 'Vapor', 'Snow', 'Evaporation'], answer: 0, explain: 'Runoff carries water back to reservoirs.' },
        { q: 'Most of Earth\u2019s water is…', choices: ['Salty ocean water', 'Fresh lake water', 'Frozen', 'In clouds'], answer: 0, explain: 'The oceans hold almost all of it.' },
        { q: 'What would happen if the sun stopped shining?', choices: ['The water cycle would stop', 'It would rain more', 'Nothing changes', 'Oceans would freeze instantly'], answer: 0, explain: 'No sun\u2019s energy = no evaporation = the cycle stops.' },
        { q: 'Which is TRUE about Earth\u2019s water?', choices: ['It recycles round and round', 'It is used up and never returns', 'It only exists in oceans', 'It falls only as rain'], answer: 0, explain: 'The same water recycles forever through the cycle.' },
        { q: 'A farmer\u2019s well pulls up water from…', choices: ['Groundwater', 'A cloud', 'Evaporation', 'The water cycle\u2019s end'], answer: 0, explain: 'Wells reach groundwater — water stored underground.' }
      ]}
    }
  },

  /* ---------------- MATH: DATA & GRAPHS (3.PS.1) ---------------- */
  data: {
    label: 'Data & Graphs', icon: '📊', color: '#2ec4b6',
    learn: {
      'data-learn-1': {
        title: 'The data cycle',
        html: `<p><b>Data</b> is information we collect — like counting favorite ice creams in your class!</p>
        <p>Scientists and mathematicians use the <b>data cycle</b>:</p>
        <ul><li><b>1. Ask</b> a question ("What ice cream do you like?")</li>
        <li><b>2. Collect</b> the answers — use tally marks! | | | | = 4</li>
        <li><b>3. Organize</b> — put it in a graph</li>
        <li><b>4. Analyze</b> — what does it tell us? 🕵️</li></ul>`
      },
      'data-learn-2': {
        title: 'Pictographs: graphs with pictures',
        html: `<p>A <b>pictograph</b> uses pictures to show data. The <b>key</b> tells you what each picture is worth:</p>
        <p>🐶 = 2 votes</p>
        <p>Favorite pets: 🐶🐶🐶 for dogs, 🐱🐱 for cats.</p>
        <p>Dogs: 3 pictures × 2 = <b>6 votes</b>! Always check the key first — one picture might mean 1, 2, 5 or even 10!</p>`
      }
    },
    activities: {
      'data-picto-1': { type: 'picto', title: 'Favorite Fruit', key: 2, unit: 'votes', rows: [
        { sym: '🍎', label: 'Apples', count: 3 }, { sym: '🍌', label: 'Bananas', count: 2 }, { sym: '🍇', label: 'Grapes', count: 4 }
      ], questions: [
        { q: 'How many votes did APPLES get?', choices: ['3', '6', '2', '9'], answer: 1, explain: '3 pictures × 2 votes each = 6 votes.' },
        { q: 'How many votes did GRAPES get?', choices: ['4', '8', '6', '12'], answer: 1, explain: '4 pictures × 2 = 8 votes.' },
        { q: 'Which fruit is the MOST popular?', choices: ['Grapes 🍇', 'Apples 🍎', 'Bananas 🍌'], answer: 0, explain: 'Grapes have the most pictures — 4 rows worth, 8 votes!' },
        { q: 'How many MORE votes did grapes get than bananas?', choices: ['4', '2', '8', '6'], answer: 0, explain: 'Grapes 8, bananas 4. 8 − 4 = 4 more — two more pictures!' },
        { q: 'How many kids voted in ALL?', choices: ['18', '9', '16', '20'], answer: 0, explain: '6 + 4 + 8 = 18 votes total.' }
      ]},
      'data-picto-4': { type: 'picto', title: 'How Do We Get to School?', key: 2, unit: 'kids', rows: [
        { sym: '🚶', label: 'Walk', count: 6 }, { sym: '🚌', label: 'Bus', count: 4 }, { sym: '🚗', label: 'Car', count: 3 }, { sym: '🚲', label: 'Bike', count: 2 }
      ], questions: [
        { q: 'How many kids take the BUS?', choices: ['4', '8', '6', '2'], answer: 1, explain: '4 pictures × 2 = 8 kids.' },
        { q: 'Which way is the MOST popular?', choices: ['Walking 🚶', 'Bus 🚌', 'Car 🚗', 'Bike 🚲'], answer: 0, explain: 'Walking has the most pictures — 6 × 2 = 12 walkers.' },
        { q: 'How many MORE kids walk than ride the bus?', choices: ['4', '2', '12', '6'], answer: 0, explain: '12 − 8 = 4 more.' },
        { q: 'Walkers + car riders together?', choices: ['18', '9', '14', '30'], answer: 0, explain: '12 + 6 = 18.' },
        { q: 'How many kids answered the survey in ALL?', choices: ['30', '15', '8', '60'], answer: 0, explain: '12 + 8 + 6 + 4 = 30.' }
      ]},
      'data-picto-2': { type: 'picto', title: 'Class Pets', key: 5, unit: 'kids', rows: [
        { sym: '🐶', label: 'Dogs', count: 4 }, { sym: '🐱', label: 'Cats', count: 2 }, { sym: '🐟', label: 'Fish', count: 3 }
      ], questions: [
        { q: 'How many kids have DOGS?', choices: ['4', '20', '9', '15'], answer: 1, explain: '4 pictures × 5 votes = 20.' },
        { q: 'Which pet got the FEWEST votes?', choices: ['Cats 🐱', 'Dogs 🐶', 'Fish 🐟'], answer: 0, explain: 'Cats have the fewest pictures — only 2, so 10 votes.' },
        { q: 'How many kids have dogs OR fish?', choices: ['35', '20', '7', '45'], answer: 0, explain: '20 + 15 = 35.' },
        { q: 'How many more kids have dogs than cats?', choices: ['10', '2', '5', '20'], answer: 0, explain: '20 − 10 = 10 more — two more pictures × 5.' },
        { q: 'How many kids voted in ALL?', choices: ['45', '9', '35', '25'], answer: 0, explain: '20 + 10 + 15 = 45.' }
      ]},
      'data-picto-3': { type: 'picto', title: 'Sunny Days This Summer', key: 10, unit: 'days', rows: [
        { sym: '☀️', label: 'June', count: 3 }, { sym: '☀️', label: 'July', count: 6 }, { sym: '☀️', label: 'August', count: 5 }
      ], questions: [
        { q: 'How many sunny days did JUNE have?', choices: ['3', '30', '13', '6'], answer: 1, explain: '3 pictures × 10 = 30.' },
        { q: 'Which month had the MOST sunny days?', choices: ['July', 'June', 'August'], answer: 0, explain: 'July has the most pictures — 6 × 10 = 60 days!' },
        { q: 'How many more sunny days did July have than June?', choices: ['30', '3', '10', '60'], answer: 0, explain: '60 − 30 = 30 — three more pictures × 10.' },
        { q: 'August + June together had how many?', choices: ['80', '8', '35', '110'], answer: 0, explain: '50 + 30 = 80.' },
        { q: 'Sunny days in July are how many MORE than the days it rained, if it rained 25 days?', choices: ['35', '60', '85', '25'], answer: 0, explain: '60 − 25 = 35 more sunny days.' }
      ]},
      'data-quiz-1': { type: 'quiz', title: 'Pictograph Detective', questions: [
        { q: 'Favorite fruit pictograph (🍎 = 2 votes): apples 🍎🍎🍎, bananas 🍌🍌. How many votes for apples?', choices: ['3', '6', '2', '5'], answer: 1, explain: '3 pictures × 2 votes each = 6 votes.' },
        { q: 'Same graph: 🍎🍎🍎 apples, 🍌🍌 bananas. How many MORE votes did apples get?', choices: ['1', '2', '6', '4'], answer: 1, explain: 'Apples 6, bananas 4. 6 − 4 = 2 more — one more picture!' },
        { q: 'In a pictograph, what does the KEY tell you?', choices: ['What each picture is worth', 'The winner', 'The title', 'When to stop'], answer: 0, explain: 'Always check the key — a picture might mean 2, 5 or 10!' },
        { q: '⭐ = 5 votes. The reading row has 4 stars. How many votes?', choices: ['9', '20', '45', '4'], answer: 1, explain: '4 pictures × 5 votes = 20 votes. Multiply!' },
        { q: 'Which question could you answer by collecting data from classmates?', choices: ['What is everyone\u2019s favorite sport?', 'What is 6 × 7?', 'What day comes after Monday?', 'How do you spell tree?'], answer: 0, explain: 'Data questions collect people\u2019s answers or measurements!' },
        { q: 'Tally marks: | | | |  — how many is that?', choices: ['3', '4', '5', '6'], answer: 1, explain: 'Four tallies = 4. (Five gets a diagonal slash!)' },
        { q: 'A pictograph shows 👟 = 10 kids. Soccer has 3 shoes, dance has 2. How many kids picked dance?', choices: ['30', '20', '12', '5'], answer: 1, explain: '2 pictures × 10 = 20 kids.' },
        { q: 'Which is step 1 of the data cycle?', choices: ['Ask a question', 'Make a graph', 'Publish', 'Analyze'], answer: 0, explain: 'It all starts with a question to investigate!' },
        { q: 'A pictograph key is ☀️ = 5. A row shows 7 suns. How many?', choices: ['35', '12', '57', '7'], answer: 0, explain: '7 × 5 = 35.' },
        { q: 'You survey the class about favorite colors and graph it. Which question does the BIGGEST bar answer?', choices: ['Which color is most popular?', 'Which color is the prettiest?', 'How many colors exist?', 'Who likes red?'], answer: 0, explain: 'The tallest bar = the most popular choice.' }
      ]},
      'data-quiz-2': { type: 'quiz', title: 'Data Analysis Challenge', questions: [
        { q: 'A bar graph shows: soccer 8, swim 5, dance 3. Which got the FEWEST votes?', choices: ['Dance', 'Swim', 'Soccer'], answer: 0, explain: 'The shortest bar — dance with 3.' },
        { q: 'Same graph (soccer 8, swim 5, dance 3): how many kids voted in ALL?', choices: ['13', '16', '8', '11'], answer: 1, explain: 'Add them all: 8 + 5 + 3 = 16.' },
        { q: 'Soccer 8 vs dance 3 — how many MORE picked soccer?', choices: ['11', '5', '3', '8'], answer: 1, explain: '8 − 3 = 5 more.' },
        { q: '🌞 = 4 sunny days. If July had 6 suns, how many sunny days?', choices: ['10', '24', '46', '6'], answer: 1, explain: '6 × 4 = 24 sunny days.' },
        { q: 'You want to know the class\u2019s favorite color. Best way to collect data?', choices: ['Ask every classmate and tally their answers', 'Guess', 'Ask your dog', 'Only ask your best friend'], answer: 0, explain: 'Ask everyone in the group you\u2019re studying, and record with tallies!' },
        { q: 'How many kids chose swim (👟 = 2)? Soccer 👟👟👟👟, swim 👟👟👟, dance 👟', choices: ['6', '3', '8', '2'], answer: 0, explain: '3 pictures × 2 = 6 kids.' },
        { q: 'The title of a graph tells you…', choices: ['What the data is about', 'Who made it', 'The biggest number', 'The date'], answer: 0, explain: 'The title announces what question the data answers.' },
        { q: 'Which graph shows data with PICTURES?', choices: ['Pictograph', 'Bar graph', 'Tally chart', 'Number line'], answer: 0, explain: 'PICTOgraph — pictures!' },
        { q: 'A bar graph shows: reading 12, math 9, art 15. Which statement is TRUE?', choices: ['Art got the most votes and math the fewest', 'Math got the most votes', 'Reading got 15', 'All are equal'], answer: 0, explain: 'Tallest bar = most (art 15); shortest = fewest (math 9).' },
        { q: 'What is the FINAL step of the data cycle?', choices: ['Analyze the results and share what you learned', 'Ask a question', 'Collect', 'Tally'], answer: 0, explain: 'Analyzing and communicating results completes the cycle!' }
      ]},
      'data-match': { type: 'match', title: 'Data Word Match', instructions: 'Tap a word, then tap what it means!', pairs: [
        ['Data', 'Collected information'], ['Pictograph', 'Graph with pictures'], ['Key', 'What each picture is worth'], ['Tally marks', 'Counting strokes'], ['Bar graph', 'Graph with bars'], ['Survey', 'Asking people questions']
      ]},
      'data-practice-test': { type: 'quiz', title: '📊 Data Practice Test', practice: true, questions: [
        { q: '🍎 = 2. Apples have 5 pictures. How many votes?', choices: ['5', '7', '10', '2'], answer: 2, explain: '5 × 2 = 10 votes.' },
        { q: 'Which comes right after COLLECTING data?', choices: ['Organize it into a graph', 'Ask a question', 'Eat a snack', 'Tell a story'], answer: 0, explain: 'Ask → collect → organize → analyze.' },
        { q: 'Bar graph: cats 7, dogs 9. How many MORE dogs?', choices: ['2', '16', '9', '7'], answer: 0, explain: '9 − 7 = 2.' },
        { q: '🔥 = 3. Winter has 4 fires, summer 1. How many fires total?', choices: ['7', '15', '12', '4'], answer: 1, explain: '(4 + 1) × 3 = 15.' },
        { q: 'What do we call the information we collect?', choices: ['Data', 'Tallies', 'Keys', 'Titles'], answer: 0, explain: 'Data!' },
        { q: '⭐ = 5. Which row shows 15 votes?', choices: ['⭐⭐⭐', '⭐⭐', '⭐⭐⭐⭐', '⭐'], answer: 0, explain: '3 × 5 = 15.' },
        { q: 'Why do graphs have keys and labels?', choices: ['So people can understand what the data shows', 'To make them colorful', 'To hide the answer', 'No reason'], answer: 0, explain: 'Communicating results clearly is the last step of the data cycle!' },
        { q: 'Tally: ||||  ||| — how many?', choices: ['7', '8', '9', '5'], answer: 0, explain: 'Four tallies plus three = 7.' },
        { q: 'Which question is a DATA question?', choices: ['How many books did each kid read this month?', 'What is 9 + 1?', 'How do you spell book?', 'What is a noun?'], answer: 0, explain: 'It collects information from a group.' },
        { q: 'Soccer 8, swim 5, dance 3. Which TWO together equal soccer\u2019s 8?', choices: ['Swim 5 + dance 3', 'Swim + swim', 'Dance + dance', 'None'], answer: 0, explain: '5 + 3 = 8 — neat pattern!' }
      ]}
    }
  },

  /* ---------------- MATH: MULTIPLICATION & DIVISION (3.CE.2) ---------------- */
  times: {
    label: 'Multiplication', icon: '✖️', color: '#e76f51',
    learn: {
      'times-learn-1': {
        title: 'Multiplication = groups of',
        html: `<p><b>3 × 4</b> means <b>3 groups of 4</b>. Picture 3 plates with 4 cookies each: 4 + 4 + 4 = 12 cookies!</p>
        <ul><li><b>×0</b> — zero groups of anything = 0. 7 × 0 = 0!</li>
        <li><b>×1</b> — one group of 7 is just 7. 8 × 1 = 8</li>
        <li><b>×2</b> — doubles! 2 × 6 = 6 + 6 = 12</li>
        <li><b>×5</b> — count by 5s: 5, 10, 15, 20… like the clock!</li>
        <li><b>×10</b> — add a zero: 7 × 10 = 70</li></ul>`
      },
      'times-learn-2': {
        title: 'Division = fair sharing',
        html: `<p><b>Division</b> shares things equally. 10 ÷ 2 means: 10 cookies, 2 friends — how many each? Each gets <b>5</b>!</p>
        <p>Division is multiplication\u2019s backwards twin: because 2 × 5 = 10, we know 10 ÷ 2 = 5. Knowing times tables makes division easy!</p>`
      }
    },
    activities: {
      'times-quiz-1': { type: 'quiz', title: 'Times Table Sprint', questions: [
        { q: 'What is 2 × 7?', choices: ['14', '9', '27', '12'], answer: 0, explain: 'Doubles: 7 + 7 = 14.' },
        { q: 'What is 5 × 3?', choices: ['15', '8', '53', '10'], answer: 0, explain: 'Count by 5s three times: 5, 10, 15.' },
        { q: 'What is 10 × 6?', choices: ['60', '16', '66', '6'], answer: 0, explain: '×10 = add a zero: 60.' },
        { q: 'What is 0 × 8?', choices: ['8', '0', '80', '1'], answer: 1, explain: 'Zero groups of anything is nothing: 0.' },
        { q: 'What is 1 × 9?', choices: ['9', '10', '1', '0'], answer: 0, explain: 'One group of 9 is just 9.' },
        { q: 'What is 2 × 8?', choices: ['16', '10', '28', '82'], answer: 0, explain: '8 + 8 = 16.' },
        { q: 'What is 5 × 5?', choices: ['10', '25', '55', '20'], answer: 1, explain: 'Count by 5s five times: 25.' },
        { q: 'What is 10 × 10?', choices: ['100', '20', '101', '110'], answer: 0, explain: 'Ten tens = 100!' },
        { q: 'What is 5 × 6?', choices: ['30', '35', '56', '11'], answer: 0, explain: 'Count by 5s six times: 30.' },
        { q: 'What is 2 × 15? (Hint: double it)', choices: ['30', '32', '215', '17'], answer: 0, explain: '15 + 15 = 30.' },
        { q: 'Which is TRUE?', choices: ['2 × 8 = 8 × 2', '2 × 8 > 8 × 2', '2 × 8 < 8 × 2'], answer: 0, explain: 'Swapping the order never changes a product — 16 either way!' },
        { q: 'If 4 × 5 = 20, then 20 ÷ 5 = ?', choices: ['4', '5', '25', '15'], answer: 0, explain: 'Division undoes multiplication!' },
        { q: 'Skip count: 5, 10, 15, 20, ___', choices: ['25', '21', '30', '22'], answer: 0, explain: '+5 each step: 25.' },
        { q: 'What is 10 × 12?', choices: ['120', '112', '121', '102'], answer: 0, explain: '×10 = add a zero: 120.' }
      ]},
      'times-quiz-2': { type: 'quiz', title: 'Division & Word Problems', questions: [
        { q: '12 cookies, 2 friends share fairly. How many each?', choices: ['6', '4', '2', '12'], answer: 0, explain: '12 ÷ 2 = 6 (because 2 × 6 = 12).' },
        { q: 'There are 5 boxes with 2 marbles each. How many marbles?', choices: ['7', '10', '25', '12'], answer: 1, explain: '5 × 2 = 10 marbles.' },
        { q: 'What is 20 ÷ 5?', choices: ['4', '5', '10', '25'], answer: 0, explain: 'How many 5s in 20? Four: 5, 10, 15, 20.' },
        { q: 'What is 0 ÷ 4?', choices: ['0', '4', '1', 'Cannot do'], answer: 0, explain: 'Zero shared among 4 people: everyone gets 0.' },
        { q: 'A spider has 8 legs. How many legs on 2 spiders?', choices: ['10', '16', '82', '8'], answer: 1, explain: '2 × 8 = 16.' },
        { q: '15 ÷ 3 = ?', choices: ['5', '4', '12', '45'], answer: 0, explain: '3 × 5 = 15, so 15 ÷ 3 = 5.' },
        { q: 'Every day you read 10 pages. How many pages in 5 days?', choices: ['15', '50', '105', '40'], answer: 1, explain: '5 × 10 = 50 pages.' },
        { q: '18 kids, 2 equal teams. How many on each team?', choices: ['9', '8', '36', '6'], answer: 0, explain: '18 ÷ 2 = 9 per team.' },
        { q: 'What is 24 ÷ 2?', choices: ['12', '11', '24', '6'], answer: 0, explain: 'Half of 24 = 12.' },
        { q: 'Zoe bakes 30 muffins on 5 trays, the same number on each. How many per tray?', choices: ['5', '6', '25', '35'], answer: 1, explain: '30 ÷ 5 = 6 (because 5 × 6 = 30).' },
        { q: 'A sticker pack holds 10 stickers. How many packs do you need for 70 stickers?', choices: ['7', '60', '17', '700'], answer: 0, explain: '70 ÷ 10 = 7 packs.' },
        { q: 'Sam has 3 bags of 6 marbles. Ben has 8 marbles. How many do they have TOGETHER?', choices: ['26', '17', '54', '18'], answer: 0, explain: 'Two steps! 3 × 6 = 18, then 18 + 8 = 26.' },
        { q: 'What is 100 ÷ 10?', choices: ['10', '1', '100', '90'], answer: 0, explain: 'Ten tens make 100, so 100 ÷ 10 = 10.' }
      ]},
      'times-match': { type: 'match', title: 'Match the Facts', instructions: 'Tap a fact, then tap its answer!', pairs: [
        ['2 × 9', '18'], ['5 × 4', '20'], ['10 × 3', '30'], ['0 × 7', '0'], ['1 × 6', '6'], ['2 × 5', '10']
      ]},
      'times-practice-test': { type: 'quiz', title: '✖️ Multiplication & Data Practice Test', practice: true, questions: [
        { q: 'What is 5 × 8?', choices: ['40', '35', '58', '13'], answer: 0, explain: 'Count by 5s eight times: 40.' },
        { q: 'What is 2 × 12? (Hint: double it!)', choices: ['24', '14', '212', '22'], answer: 0, explain: '12 + 12 = 24.' },
        { q: 'What is 36 ÷ 6? (Hint: 6 × 6)', choices: ['6', '5', '30', '7'], answer: 0, explain: '6 × 6 = 36, so 36 ÷ 6 = 6.' },
        { q: '7 friends get 2 stickers each. How many stickers?', choices: ['9', '14', '27', '7'], answer: 1, explain: '7 × 2 = 14.' },
        { q: 'What is 10 × 8?', choices: ['80', '18', '108', '8'], answer: 0, explain: '×10: add a zero — 80.' },
        { q: '🍎 = 2. 7 apples show in a pictograph. How many?', choices: ['9', '14', '27', '7'], answer: 1, explain: '7 × 2 = 14.' },
        { q: 'What is 45 ÷ 5?', choices: ['9', '8', '40', '5'], answer: 0, explain: 'Count by 5s to 45: nine 5s. 45 ÷ 5 = 9.' },
        { q: 'What is 1 × 100?', choices: ['100', '1', '101', '0'], answer: 0, explain: 'One group of 100 is 100.' },
        { q: 'Division and multiplication are…', choices: ['Opposites (inverses)', 'The same thing', 'Enemies', 'Both adding'], answer: 0, explain: 'They undo each other: 2 × 5 = 10 undoes 10 ÷ 2 = 5.' },
        { q: 'A pictograph key says 🐱 = 5. Cats have 6 pictures. Dogs have 5 pictures worth 6 (🐶 = 6). Which has more votes?', choices: ['Cats: 30', 'Dogs: 30 — a tie!', 'Dogs: 36', 'Cats: 36'], answer: 1, explain: 'Cats 6 × 5 = 30; dogs 5 × 6 = 30. A perfect tie!' }
      ]}
    }
  },

  /* ---------------- SOCIAL STUDIES: ANCIENT CHINA (SOL 3.5) ---------------- */
  china: {
    label: 'Ancient China', icon: '🏮', color: '#d64550',
    learn: {
      'china-learn-1': {
        title: 'Land of rivers',
        html: `<p>Ancient China was in <b>East Asia</b> — far across the world from Egypt! Like Egypt, China grew up around <b>rivers</b>:</p>
        <ul><li>The <b>Huang He</b> (Yellow River) — called that because yellow mud colors its water</li>
        <li>The <b>Yangtze</b> — the longest river in Asia</li></ul>
        <p>Farmers planted <b>rice</b> in wet fields called paddies along the rivers. To the southwest stood the mighty <b>Himalaya</b> mountains — home of Mount Everest — and to the north lay the <b>Gobi Desert</b>. 🏔️🏜️</p>`
      },
      'china-learn-2': {
        title: 'Emperors and the Great Wall',
        html: `<p>Instead of pharaohs, China was ruled by an <b>emperor</b> — and ruling families called <b>dynasties</b> passed the throne down for generations.</p>
        <p>An emperor named <b>Qin</b> (say "Chin") united ALL of China — people say the country\u2019s name, China, comes from him!</p>
        <p>The greatest building project ever? The <b>Great Wall</b> — thousands of miles of wall built to keep invaders out. It is the longest structure humans ever built. 🧱</p>`
      },
      'china-learn-3': {
        title: 'Incredible inventions 🏮',
        html: `<p>Ancient Chinese inventors gave the world amazing things:</p>
        <ul><li><b>Paper</b> — yes, paper was invented in China!</li>
        <li><b>Silk</b> — super-soft cloth from silkworms. It was a SECRET for a thousand years!</li>
        <li><b>Porcelain</b> — beautiful, delicate "china" dishes</li>
        <li><b>Kites</b> and <b>fireworks</b> 🎆</li></ul>
        <p>People drank <b>tea</b>, farmers grew rice and millet, and writing used beautiful <b>characters</b> — thousands of little drawings-turned-words!</p>`
      }
    },
    activities: {
      'china-quiz-geo': { type: 'quiz', title: 'China: Land & Rulers', questions: [
        { q: 'Ancient China is on which continent?', choices: ['Asia', 'Africa', 'Europe', 'Australia'], answer: 0, explain: 'East Asia — very far from Egypt!' },
        { q: 'Which TWO great rivers ran through Ancient China?', choices: ['Huang He and Yangtze', 'Nile and Amazon', 'Mississippi and Danube'], answer: 0, explain: 'The Huang He (Yellow River) and the Yangtze.' },
        { q: 'Why is the Huang He called the YELLOW River?', choices: ['Yellow mud in the water', 'Yellow boats', 'Yellow fish', 'It glows'], answer: 0, explain: 'Yellow-brown mud (silt) colors the water.' },
        { q: 'Which desert lies north of Ancient China?', choices: ['The Gobi', 'The Sahara', 'The Gobi Gurvansaikhan is too long so: Sahara again', 'Death Valley'], answer: 0, explain: 'The Gobi Desert!' },
        { q: 'Who ruled Ancient China?', choices: ['An emperor', 'A pharaoh', 'A president', 'A scribe'], answer: 0, explain: 'Emperors ruled; their family lines were called dynasties.' },
        { q: 'Why did ancient farmers build villages NEXT to rivers?', choices: ['Water for crops and fish to eat', 'Rivers were pretty', 'To surf', 'To hide from the emperor'], answer: 0, explain: 'Rivers meant drinking water, fish, and irrigation for rice paddies — just like the Nile in Egypt!' },
        { q: 'Which mountains are southwest of China?', choices: ['The Himalayas', 'The Alps', 'The Appalachians', 'Mount Doom'], answer: 0, explain: 'The Himalayas — home of Mount Everest.' },
        { q: 'What did farmers grow in wet fields called paddies?', choices: ['Rice', 'Coconuts', 'Cactus', 'Wheat only'], answer: 0, explain: 'Rice paddies — flooded fields perfect for rice.' },
        { q: 'Rivers like the Huang He mattered to China for the SAME reason the Nile mattered to Egypt. What reason?', choices: ['Floods watered farms and left rich soil', 'They made pretty views', 'They were walls', 'They were full of salt'], answer: 0, explain: 'River valleys = water + rich soil = farming = civilizations. Same story in Egypt, China, and everywhere!' },
        { q: 'How did the Himalayas AND the Gobi Desert help China?', choices: ['They acted like giant natural walls', 'They grew crops', 'They made it rain', 'They were good for sleds'], answer: 0, explain: 'Mountains and deserts are hard to cross — natural protection.' },
        { q: 'China\u2019s landscape includes…', choices: ['Long rivers, huge mountains, AND a desert', 'Only flat farmland', 'Only mountains', 'Only desert'], answer: 0, explain: 'China has all three — rivers, the Himalayas, and the Gobi.' }
      ]},
      'china-quiz-life': { type: 'quiz', title: 'China: Inventions & Life', questions: [
        { q: 'Which everyday item was invented in Ancient China?', choices: ['Paper', 'Forks', 'Sandals', 'Doors'], answer: 0, explain: 'Paper! The world wrote on papyrus, clay or bark before that.' },
        { q: 'What is silk?', choices: ['Super-soft cloth from silkworm cocoons', 'A kind of rice', 'A wall material', 'A tea'], answer: 0, explain: 'Silkworms spin silk cocoons; the Chinese discovered how to use the thread.' },
        { q: 'Why was the Great Wall built?', choices: ['To keep invaders out', 'As a racetrack', 'To block the river', 'For kite flying'], answer: 0, explain: 'Thousands of miles of wall to protect China from northern invaders.' },
        { q: 'The name "China" may come from the name of which emperor?', choices: ['Qin', 'Nixon', 'Chang', 'Xi'], answer: 0, explain: 'Emperor Qin (say "Chin") united China — and the country may be named after him!' },
        { q: 'Which of these were invented in China?', choices: ['Kites and fireworks', 'Bicycles and scooters', 'Telephones', 'Trampolines'], answer: 0, explain: 'Kites AND fireworks — both Chinese inventions!' },
        { q: 'What is porcelain?', choices: ['Beautiful delicate dishes ("fine china")', 'A silk jacket', 'A kind of tea', 'A wall brick'], answer: 0, explain: 'Porcelain dishes were so fine that dishes are still called "china"!' },
        { q: 'Chinese writing uses…', choices: ['Characters — thousands of little symbols', 'An alphabet of 26 letters', 'Only numbers', 'Emoji'], answer: 0, explain: 'Each character is a word or idea — very different from our alphabet!' },
        { q: 'What drink is China famous for?', choices: ['Tea', 'Soda', 'Juice', 'Milkshakes'], answer: 0, explain: 'Tea! The Chinese drank it first, thousands of years ago.' },
        { q: 'What is a dynasty?', choices: ['A line of rulers from the same family', 'A kind of boat', 'A war drum', 'A paper scroll'], answer: 0, explain: 'Dynasties passed the emperor\u2019s throne down through the family.' },
        { q: 'Why was silk SO valuable on trade routes?', choices: ['It was soft, rare, and only China knew how to make it', 'It was heavy', 'It was free', 'It glowed in the dark'], answer: 0, explain: 'Keeping the silkworm secret gave China a monopoly for centuries!' },
        { q: 'How is Chinese writing DIFFERENT from our writing?', choices: ['Characters stand for whole words or ideas, not single sounds', 'It has more letters', 'It uses only vowels', 'It is written in circles'], answer: 0, explain: 'Thousands of characters vs our 26-letter alphabet!' },
        { q: 'Egypt built pyramids. What giant structure did China build?', choices: ['The Great Wall', 'The Great Pyramid', 'The Colosseum', 'The Eiffel Tower'], answer: 0, explain: 'The Great Wall — the longest structure humans ever built.' }
      ]},
      'china-match': { type: 'match', title: 'China Word Match', instructions: 'Tap a word, then tap what it means!', pairs: [
        ['Emperor', 'Ruler of China'], ['Dynasty', 'Ruling family'], ['Huang He', 'Yellow River'], ['Silk', 'Soft cloth from worms'], ['Paper', 'Invented in China'], ['Great Wall', 'Longest structure ever'], ['Porcelain', 'Fine dishes'], ['Paddies', 'Rice fields'], ['Fireworks', 'Chinese invention'], ['Himalayas', 'Giant mountains'], ['Yangtze', 'Longest river in Asia'], ['Tea', 'China\u2019s famous drink'], ['Gobi', 'Desert north of China'], ['Qin', 'Emperor who united China']
      ]},
      'china-practice-test': { type: 'quiz', title: '🏮 China Practice Test', practice: true, questions: [
        { q: 'Ancient China was in the ____ of Asia.', choices: ['East', 'West', 'Middle', 'South Pole'], answer: 0, explain: 'East Asia.' },
        { q: 'The Yangtze is famous for being…', choices: ['The longest river in Asia', 'The yellowest water', 'A mountain', 'The saltiest'], answer: 0, explain: 'The Yangtze is Asia\u2019s longest river.' },
        { q: 'What connected keeping silkworms to making beautiful cloth?', choices: ['Silk', 'Paper', 'Tea', 'Porcelain'], answer: 0, explain: 'Silk thread from cocoons became China\u2019s famous cloth.' },
        { q: 'Who passed the throne down through ruling families?', choices: ['Dynasties of emperors', 'Farmers', 'The Great Wall', 'Scribes'], answer: 0, explain: 'Dynasties — emperor families ruling for generations.' },
        { q: 'Rice grew best in…', choices: ['Wet paddies along rivers', 'The Gobi Desert', 'Mountain tops', 'The ocean'], answer: 0, explain: 'Flooded fields called paddies.' },
        { q: 'The Himalayas and the Gobi Desert are…', choices: ['Natural barriers around China', 'Two Chinese cities', 'Emperor names', 'Inventions'], answer: 0, explain: 'Mountains and deserts made China hard to invade.' },
        { q: 'Which invention came from Ancient China?', choices: ['Paper', 'The computer', 'The telephone', 'The car'], answer: 0, explain: 'Paper — one of China\u2019s greatest gifts to the world.' },
        { q: 'Tea, kites, fireworks, silk and paper were all…', choices: ['Chinese firsts', 'Egyptian gifts', 'Roman projects', 'Greek games'], answer: 0, explain: 'All invented in Ancient China!' },
        { q: 'The Great Wall protected China from…', choices: ['Invaders from the north', 'Floods', 'Rain', 'Dragons'], answer: 0, explain: 'It guarded against northern invaders.' },
        { q: 'Like Egypt\u2019s Nile, China\u2019s Huang He was important because…', choices: ['It flooded and watered the farms', 'It was a wall', 'It was made of silk', 'It had no water'], answer: 0, explain: 'River valleys = rich soil = farming = civilizations!' }
      ]}
    }
  }
};
