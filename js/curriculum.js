/*
 * Weekly curriculum + exam dates.
 * REGENERATED WEEKLY by Claude Code from the teacher's newsletter.
 * Each day is a list of blocks: {content, learn, activities[], minutes, why}
 * learn: lesson card id (or null)   activities: activity ids from CONTENT
 */

const EXAMS = [
  { subject: 'egypt', label: 'Ancient Egypt Test', icon: '🏺', date: '2026-12-09' },
  { subject: 'watercycle', label: 'Water Cycle Test', icon: '💧', date: '2026-12-15' },
  { subject: 'fractions', label: 'Fractions Assessment', icon: '🍕', date: '2026-12-16' }
];

const WEEKS = [

  /* ============ WEEK OF NOV 30 – DEC 6: Egypt ramp + fractions ============ */
  {
    id: '2026-11-30', start: '2026-11-30', end: '2026-12-06', summary: 'Egypt test is next week! Fractions practice every day.',
    days: {
      '2026-11-30': [
        { content: 'fractions', learn: 'frac-learn-1', activities: ['frac-quiz-basics'], minutes: 15, why: 'Sharpen fraction basics for the Dec 16 test' },
        { content: 'egypt', learn: 'egy-learn-1', activities: ['egypt-quiz-geo'], minutes: 15, why: 'The Nile is a favorite test question' },
        { content: 'ela', learn: 'ela-learn-vocab', activities: ['ela-vocab-match'], minutes: 15, why: 'Voting words from this week’s reading' },
        { content: 'phonics', learn: 'ph-learn-suffix', activities: ['ph-suffix-match'], minutes: 15, why: 'Word endings: -ness, -ment, -able' }
      ],
      '2026-12-01': [
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Mixed numbers show up on every test' },
        { content: 'egypt', learn: 'egy-learn-2', activities: ['egypt-quiz-life'], minutes: 15, why: 'Pharaohs & pyramids' },
        { content: 'ela', learn: 'ela-learn-pronouns', activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun-antecedent agreement' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix speed round' }
      ],
      '2026-12-02': [
        { content: 'fractions', learn: 'frac-learn-3', activities: ['frac-quiz-compare'], minutes: 15, why: 'Which fraction wins?' },
        { content: 'egypt', learn: 'egy-learn-3', activities: ['egypt-match'], minutes: 15, why: 'Daily life word match' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab pop quiz' },
        { content: 'phonics', learn: 'ph-learn-prefix', activities: ['ph-prefix-quiz'], minutes: 15, why: 'uni-, bi-, tri-' }
      ],
      '2026-12-03': [
        { content: 'fractions', learn: null, activities: ['frac-match-equals', 'frac-quiz-basics'], minutes: 15, why: 'Fraction match-up + review' },
        { content: 'egypt', learn: 'egy-learn-4', activities: ['egypt-quiz-geo'], minutes: 15, why: 'Inventions & geography review' },
        { content: 'ela', learn: 'ela-learn-races', activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses + R.A.C.E.S.' },
        { content: 'geometry', learn: 'geo-learn-1', activities: ['geo-quiz'], minutes: 15, why: 'Keep polygons fresh' }
      ],
      '2026-12-04': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper', 'frac-shade'], minutes: 15, why: 'Improper fraction drill + shading studio' },
        { content: 'egypt', learn: null, activities: ['egypt-practice-test'], minutes: 15, why: '🚨 Mini Egypt practice test — test is Tuesday!' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun review' },
        { content: 'adaptations', learn: 'ada-learn-1', activities: ['ada-match'], minutes: 15, why: 'Science review: adaptations' }
      ],
      '2026-12-05': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Weekend fraction warm-up' },
        { content: 'egypt', learn: null, activities: ['egypt-quiz-life'], minutes: 15, why: 'Egypt review' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Adaptation safari' }
      ],
      '2026-12-06': [
        { content: 'egypt', learn: null, activities: ['egypt-quiz-geo'], minutes: 15, why: 'Light Sunday review' },
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fraction matching' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Tense review' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefix review' }
      ]
    }
  },

  /* ============ WEEK OF DEC 7 – DEC 13: Egypt TEST, water cycle begins ============ */
  {
    id: '2026-12-07', start: '2026-12-07', end: '2026-12-13', summary: '🏺 Egypt Test Wednesday! New science: the Water Cycle (test Dec 15).',
    days: {
      '2026-12-07': [
        { content: 'egypt', learn: null, activities: ['egypt-practice-test'], minutes: 15, why: '🚨 Full Egypt practice test — test is in 2 days!' },
        { content: 'watercycle', learn: 'wc-learn-1', activities: ['wc-quiz-1'], minutes: 15, why: 'New science unit: meet the water cycle!' },
        { content: 'ela', learn: 'ela-learn-pov', activities: ['ela-pov-quiz'], minutes: 15, why: 'New ELA unit: who tells the story?' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Fractions keep rolling' }
      ],
      '2026-12-08': [
        { content: 'egypt', learn: null, activities: ['egypt-quiz-geo', 'egypt-quiz-life'], minutes: 15, why: 'Final Egypt review before the big test' },
        { content: 'watercycle', learn: 'wc-learn-2', activities: ['wc-quiz-1'], minutes: 15, why: 'The cycle: evaporation → clouds → rain' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Unit 3 vocab wrap-up' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper', 'frac-shade-2'], minutes: 15, why: 'Mixed numbers + shading' }
      ],
      '2026-12-09': [
        { content: 'egypt', learn: null, activities: ['egypt-match'], minutes: 15, why: '🏺 TEST DAY — confidence round. You\u2019ve got this!' },
        { content: 'watercycle', learn: null, activities: ['wc-quiz-1'], minutes: 15, why: 'Water cycle practice' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Spot the storyteller' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Compare those fractions' }
      ],
      '2026-12-10': [
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Improper & mixed — test in 6 days' },
        { content: 'watercycle', learn: 'wc-learn-2', activities: ['wc-quiz-2'], minutes: 15, why: 'Cycle challenge' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon warm-up' }
      ],
      '2026-12-11': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare', 'frac-match-equals'], minutes: 15, why: 'Compare + equivalent match' },
        { content: 'watercycle', learn: null, activities: ['wc-match'], minutes: 15, why: 'Cycle word match' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view practice' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix speed round' }
      ],
      '2026-12-12': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper', 'frac-shade'], minutes: 15, why: 'Mixed number drill + shading' },
        { content: 'watercycle', learn: 'wc-learn-3', activities: ['wc-quiz-2'], minutes: 15, why: 'The sun runs the show' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Old science, kept fresh' }
      ],
      '2026-12-13': [
        { content: 'watercycle', learn: null, activities: ['wc-practice-test'], minutes: 15, why: '🚨 Water cycle practice test — test is Tuesday!' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Compare & win' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun review' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon break' }
      ]
    }
  },

  /* ============ WEEK OF DEC 14 – DEC 20: Water cycle + Fractions TESTS ============ */
  {
    id: '2026-12-14', start: '2026-12-14', end: '2026-12-20', summary: '💧 Water Cycle Test Tuesday! 🍕 Fractions Test Wednesday! Practice tests Monday.',
    days: {
      '2026-12-14': [
        { content: 'watercycle', learn: null, activities: ['wc-practice-test'], minutes: 15, why: '🚨 Water cycle practice test — test TOMORROW!' },
        { content: 'fractions', learn: null, activities: ['frac-practice-test'], minutes: 15, why: '🚨 Fractions practice test — test Wednesday!' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefix review' }
      ],
      '2026-12-15': [
        { content: 'watercycle', learn: 'wc-learn-2', activities: ['wc-match'], minutes: 15, why: '💧 TEST DAY — confidence round. You are ready!' },
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper', 'frac-shade-2'], minutes: 15, why: 'Last mixed-number drill before the test' },
        { content: 'ela', learn: 'ela-learn-pov', activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon fun' }
      ],
      '2026-12-16': [
        { content: 'fractions', learn: 'frac-learn-1', activities: ['frac-quiz-basics'], minutes: 15, why: '🍕 TEST DAY — confidence round. You are ready!' },
        { content: 'watercycle', learn: null, activities: ['wc-quiz-1'], minutes: 15, why: 'Happy water cycle round' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'adaptations', learn: null, activities: ['ada-match'], minutes: 15, why: 'Adaptation match' }
      ],
      '2026-12-17': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper', 'frac-shade'], minutes: 15, why: 'Keep fractions warm + shading' },
        { content: 'watercycle', learn: null, activities: ['wc-quiz-2'], minutes: 15, why: 'Cycle challenge' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-match'], minutes: 15, why: 'Suffix match' }
      ],
      '2026-12-18': [
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fraction games' },
        { content: 'watercycle', learn: null, activities: ['wc-match'], minutes: 15, why: 'Water word match' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronouns' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefixes' }
      ],
      '2026-12-19': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Weekend review' },
        { content: 'egypt', learn: null, activities: ['egypt-quiz-geo'], minutes: 15, why: 'Egypt refresher' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Storyteller practice' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Safari round' }
      ],
      '2026-12-20': [
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon practice' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Compare round' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix snap' }
      ]
    }
  },

  /* ============ WINTER BREAK DEC 21 – JAN 3: light optional review ============ */
  {
    id: '2026-12-21', start: '2026-12-21', end: '2027-01-03', summary: 'Winter break! ❄️ Light review weeks — keep the streak alive with easy favorites.',
    everyday: [
      { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fun fraction matching' },
      { content: 'watercycle', learn: null, activities: ['wc-match'], minutes: 15, why: 'Water cycle match' },
      { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
      { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefix pop' }
    ]
  }
];
/* Exam-eve ramp: the day before a test, that subject gets a second block
   (30 min of focus); a non-essential block is dropped to keep the day ~60 min. */
function examRamp(blocks, dateISO) {
  let out = blocks.slice();
  for (const e of EXAMS) {
    // distance from THIS day (not today) so the week view shows ramps only on true exam-eves
    const delta = Math.round((new Date(e.date + 'T12:00:00') - new Date(dateISO + 'T12:00:00')) / 86400000);
    if (delta !== 1) continue;
    const idx = out.findIndex(b => b.content === e.subject);
    if (idx === -1) continue;
    const count = out.filter(b => b.content === e.subject).length;
    if (count >= 2) continue;
    const acts = CONTENT[e.subject] ? CONTENT[e.subject].activities : {};
    const used = new Set(out.flatMap(b => b.activities));
    const pool = Object.keys(acts).filter(a => !acts[a].practice && !used.has(a));
    const all = Object.keys(acts).filter(a => !acts[a].practice);
    const actId = pool[0] || all[0] || out[idx].activities[0];
    out.splice(idx + 1, 0, { content: e.subject, learn: null, activities: [actId], minutes: 15,
      why: '🚨 ' + e.label + ' is TOMORROW — extra ' + (CONTENT[e.subject] ? CONTENT[e.subject].label : e.subject) + ' focus!' });
    for (let i = out.length - 1; i >= 0; i--) {
      const b = out[i];
      if (b.content !== e.subject && b.content !== 'ela' && b.minutes <= 15) { out.splice(i, 1); break; }
    }
  }
  return out;
}

/* Resolve a date's plan. Weeks may define per-day plans and/or an
   `everyday` plan (used for repeating break weeks). */
function getPlanForDate(dateISO) {
  for (const w of WEEKS) {
    if (dateISO >= w.start && dateISO <= w.end) {
      const plan = (w.days && w.days[dateISO]) || w.everyday;
      if (plan) return { week: w, blocks: examRamp(plan, dateISO) };
    }
  }
  const fallback = [
    { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Fraction review' },
    { content: 'egypt', learn: null, activities: ['egypt-quiz-geo'], minutes: 15, why: 'Egypt review' },
    { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
    { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Word power' }
  ];
  return { week: null, blocks: fallback };
}

function currentWeek() {
  const today = App.todayISO();
  for (const w of WEEKS) if (today >= w.start && today <= w.end) return w;
  return WEEKS[WEEKS.length - 1];
}
