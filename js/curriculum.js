/*
 * Weekly curriculum + exam dates.
 * REGENERATED WEEKLY by Claude Code from the teacher's newsletter.
 * Each day is a list of blocks: {content, learn, activities[], minutes, why}
 * learn: lesson card id (or null)   activities: activity ids from CONTENT
 */

const EXAMS = [
  { subject: 'egypt', label: 'Ancient Egypt Test', icon: '🏺', date: '2026-12-09' },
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
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper'], minutes: 15, why: 'Improper fraction drill' },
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

  /* ============ WEEK OF DEC 7 – DEC 13: Egypt TEST, fractions ramp ============ */
  {
    id: '2026-12-07', start: '2026-12-07', end: '2026-12-13', summary: '🏺 Egypt Test Wednesday! Then fractions becomes the main event.',
    days: {
      '2026-12-07': [
        { content: 'egypt', learn: null, activities: ['egypt-practice-test'], minutes: 15, why: '🚨 Full Egypt practice test — test is in 2 days!' },
        { content: 'fractions', learn: 'frac-learn-1', activities: ['frac-quiz-basics'], minutes: 15, why: 'Fraction basics refresher' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix practice' }
      ],
      '2026-12-08': [
        { content: 'egypt', learn: null, activities: ['egypt-quiz-geo', 'egypt-quiz-life'], minutes: 15, why: 'Final Egypt review before the big test' },
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Mixed numbers warm-up' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun review' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Light science review' }
      ],
      '2026-12-09': [
        { content: 'egypt', learn: 'egy-learn-4', activities: ['egypt-match'], minutes: 15, why: '🏺 TEST DAY — easy confidence round. You’ve got this!' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Fraction win after the test' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Fun polygon round' }
      ],
      '2026-12-10': [
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Fractions take over — test in 6 days' },
        { content: 'fractions', learn: 'frac-learn-3', activities: ['frac-quiz-compare'], minutes: 15, why: 'Comparing fractions' },
        { content: 'ela', learn: 'ela-learn-pronouns', activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun agreement' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefix practice' }
      ],
      '2026-12-11': [
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Equivalent fractions' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Basics speed round' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses' },
        { content: 'adaptations', learn: null, activities: ['ada-match'], minutes: 15, why: 'Adaptation match' }
      ],
      '2026-12-12': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper'], minutes: 15, why: 'Mixed number drill' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Compare & win' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-match'], minutes: 15, why: 'Suffix match' }
      ],
      '2026-12-13': [
        { content: 'fractions', learn: null, activities: ['frac-practice-test'], minutes: 15, why: '🚨 First fractions practice test!' },
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Mixed numbers again' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronouns' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon break' }
      ]
    }
  },

  /* ============ WEEK OF DEC 14 – DEC 20: Fractions TEST ============ */
  {
    id: '2026-12-14', start: '2026-12-14', end: '2026-12-20', summary: '🍕 Fractions Test Wednesday! Practice tests Monday & Tuesday.',
    days: {
      '2026-12-14': [
        { content: 'fractions', learn: null, activities: ['frac-practice-test'], minutes: 15, why: '🚨 Practice test #2 — test is Wednesday!' },
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-improper'], minutes: 15, why: 'Mixed numbers for the win' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefix review' }
      ],
      '2026-12-15': [
        { content: 'fractions', learn: 'frac-learn-3', activities: ['frac-quiz-compare'], minutes: 15, why: 'Last compare review before the test' },
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Equivalent fractions' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon fun' }
      ],
      '2026-12-16': [
        { content: 'fractions', learn: 'frac-learn-2', activities: ['frac-quiz-basics'], minutes: 15, why: '🍕 TEST DAY — confidence round. You are ready!' },
        { content: 'egypt', learn: null, activities: ['egypt-match'], minutes: 15, why: 'Happy Egypt matching' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronoun review' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Science safari' }
      ],
      '2026-12-17': [
        { content: 'geometry', learn: 'geo-learn-1', activities: ['geo-quiz'], minutes: 15, why: 'Post-test geometry refresher' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper'], minutes: 15, why: 'Keep fractions warm' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix round' }
      ],
      '2026-12-18': [
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fraction games' },
        { content: 'adaptations', learn: null, activities: ['ada-match'], minutes: 15, why: 'Adaptation matching' },
        { content: 'ela', learn: null, activities: ['ela-pronoun-quiz'], minutes: 15, why: 'Pronouns' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefixes' }
      ],
      '2026-12-19': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Weekend review' },
        { content: 'egypt', learn: null, activities: ['egypt-quiz-geo'], minutes: 15, why: 'Egypt refresher' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Tenses' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Safari round' }
      ],
      '2026-12-20': [
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygon practice' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Compare round' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-match'], minutes: 15, why: 'Suffix match' }
      ]
    }
  }
];

/* Fallback for dates with no planned week (e.g. holiday weeks): a mixed review day. */
function getPlanForDate(dateISO) {
  for (const w of WEEKS) {
    if (dateISO >= w.start && dateISO <= w.end) {
      const plan = w.days[dateISO];
      if (plan) return { week: w, blocks: plan };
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
