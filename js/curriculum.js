/*
 * Weekly curriculum + exam dates.
 * REGENERATED WEEKLY by Claude Code from the teacher's newsletter.
 * Each day is a list of blocks: {content, learn, activities[], minutes, why}
 * learn: lesson card id (or null)   activities: activity ids from CONTENT
 */

const EXAMS = [
  { subject: 'times', label: 'Unit 6 Math Test (Times & Data)', icon: '✖️', date: '2027-01-19' },
  { subject: 'china', label: 'Ancient China Test', icon: '🏮', date: '2027-01-29' }
];

const WEEKS = [

  /* ============ WINTER BREAK DEC 20 – JAN 3: light review + sneak peek ============ */
  {
    id: '2026-12-20', start: '2026-12-20', end: '2027-01-03', summary: 'Winter break! ❄️ Easy review days — plus a sneaky head-start on times tables for January.',
    everyday: [
      { content: 'times', learn: 'times-learn-1', activities: ['times-quiz-1'], minutes: 15, why: 'Sneak peek: times tables (head start for the Jan 19 test!)' },
      { content: 'fractions', learn: null, activities: ['frac-match-equals', 'frac-shade'], minutes: 15, why: 'Fraction fun — keep December\u2019s skills' },
      { content: 'watercycle', learn: null, activities: ['wc-match', 'wc-quiz-1'], minutes: 15, why: 'You learned this! Show it off' },
      { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Word games' }
    ]
  },

  /* ============ WEEK OF JAN 4 – JAN 10: multiplication, data, China intro ============ */
  {
    id: '2027-01-04', start: '2027-01-04', end: '2027-01-10', summary: 'Welcome back! New math: times tables & data graphs. New history: Ancient China 🏮',
    days: {
      '2027-01-04': [
        { content: 'times', learn: 'times-learn-1', activities: ['times-quiz-1'], minutes: 15, why: 'Multiplication = groups of (test Jan 19!)' },
        { content: 'china', learn: 'china-learn-1', activities: ['china-quiz-geo'], minutes: 15, why: 'New unit: rivers and mountains of China' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Brand new Unit 4 vocab' },
        { content: 'ela', learn: null, activities: ['ela-spelling-quiz'], minutes: 15, why: 'Vowel team spelling' }
      ],
      '2027-01-05': [
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Times table sprint' },
        { content: 'data', learn: 'data-learn-1', activities: ['data-quiz-1'], minutes: 15, why: 'New unit: the data cycle!' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Unit 4 vocab pop quiz' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'December skills, kept warm' }
      ],
      '2027-01-06': [
        { content: 'times', learn: null, activities: ['times-match'], minutes: 15, why: 'Match the facts' },
        { content: 'china', learn: 'china-learn-2', activities: ['china-quiz-geo'], minutes: 15, why: 'Emperors and the Great Wall' },
        { content: 'ela', learn: 'ela-learn-pov', activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view (Unit 4)' },
        { content: 'phonics', learn: null, activities: ['ph-suffix-quiz'], minutes: 15, why: 'Suffix snap' }
      ],
      '2027-01-07': [
        { content: 'data', learn: 'data-learn-2', activities: ['data-quiz-1'], minutes: 15, why: 'Pictographs!' },
        { content: 'times', learn: null, activities: ['times-quiz-2'], minutes: 15, why: 'Division = fair sharing' },
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: 'China word match' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Verb tenses review' }
      ],
      '2027-01-08': [
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Sprint again — beat your score!' },
        { content: 'data', learn: null, activities: ['data-quiz-2'], minutes: 15, why: 'Data detective' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'Chinese inventions' }
      ],
      '2027-01-09': [
        { content: 'times', learn: null, activities: ['times-quiz-2'], minutes: 15, why: 'Weekend warm-up' },
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China review' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlatives!' },
        { content: 'fractions', learn: null, activities: ['frac-shade'], minutes: 15, why: 'Shading studio' }
      ],
      '2027-01-10': [
        { content: 'data', learn: null, activities: ['data-match'], minutes: 15, why: 'Data word match' },
        { content: 'times', learn: null, activities: ['times-match'], minutes: 15, why: 'Fact match' },
        { content: 'ela', learn: null, activities: ['ela-spelling-quiz'], minutes: 15, why: 'Spelling bee' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'Inventions review' }
      ]
    }
  },

  /* ============ WEEK OF JAN 11 – JAN 17: math test prep ============ */
  {
    id: '2027-01-11', start: '2027-01-11', end: '2027-01-17', summary: '✖️ Math test Tuesday Jan 19 — practice tests Wed, Fri & Sunday!',
    days: {
      '2027-01-11': [
        { content: 'times', learn: 'times-learn-1', activities: ['times-quiz-1'], minutes: 15, why: 'Times tables, stronger every day' },
        { content: 'data', learn: 'data-learn-2', activities: ['data-quiz-2'], minutes: 15, why: 'Data analysis' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlative showdown' },
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China review' }
      ],
      '2027-01-12': [
        { content: 'times', learn: null, activities: ['times-quiz-2'], minutes: 15, why: 'Word problems' },
        { content: 'data', learn: null, activities: ['data-quiz-1'], minutes: 15, why: 'Pictograph practice' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper'], minutes: 15, why: 'Fraction refresher' }
      ],
      '2027-01-13': [
        { content: 'times', learn: null, activities: ['times-practice-test'], minutes: 15, why: '🚨 Math practice test #1' },
        { content: 'china', learn: 'china-learn-3', activities: ['china-quiz-life'], minutes: 15, why: 'Incredible inventions' },
        { content: 'ela', learn: null, activities: ['ela-spelling-quiz'], minutes: 15, why: 'Spelling' },
        { content: 'phonics', learn: null, activities: ['ph-prefix-quiz'], minutes: 15, why: 'Prefixes' }
      ],
      '2027-01-14': [
        { content: 'data', learn: null, activities: ['data-practice-test'], minutes: 15, why: '🚨 Data practice test' },
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Tables sprint' },
        { content: 'ela', learn: 'ela-learn-pov', activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view' },
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: 'Word match' }
      ],
      '2027-01-15': [
        { content: 'times', learn: null, activities: ['times-practice-test'], minutes: 15, why: '🚨 Full math practice test — test Tuesday!' },
        { content: 'data', learn: null, activities: ['data-quiz-2'], minutes: 15, why: 'Data challenge' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlatives' },
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China review' }
      ],
      '2027-01-16': [
        { content: 'times', learn: null, activities: ['times-quiz-2'], minutes: 15, why: 'Weekend drill' },
        { content: 'data', learn: null, activities: ['data-quiz-1'], minutes: 15, why: 'Pictographs' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'Inventions' }
      ],
      '2027-01-17': [
        { content: 'times', learn: null, activities: ['times-practice-test'], minutes: 15, why: '🚨 Final practice before Tuesday’s test!' },
        { content: 'data', learn: null, activities: ['data-match'], minutes: 15, why: 'Data match' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Storytellers' },
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fraction match' }
      ]
    }
  },

  /* ============ WEEK OF JAN 18 – JAN 24: MATH TEST TUESDAY, China focus ============ */
  {
    id: '2027-01-18', start: '2027-01-18', end: '2027-01-24', summary: '✖️ Math Test Tuesday! (No school Monday — MLK). China becomes the main event.',
    days: {
      '2027-01-18': [
        { content: 'times', learn: null, activities: ['times-match'], minutes: 15, why: 'MLK day — light warm-up for tomorrow’s test' },
        { content: 'data', learn: null, activities: ['data-match'], minutes: 15, why: 'Data match' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab match' },
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China review' }
      ],
      '2027-01-19': [
        { content: 'times', learn: 'times-learn-2', activities: ['times-quiz-1'], minutes: 15, why: '✖️ TEST DAY — confidence round!' },
        { content: 'data', learn: null, activities: ['data-quiz-1'], minutes: 15, why: 'Happy data round' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlatives' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'China review' }
      ],
      '2027-01-20': [
        { content: 'china', learn: null, activities: ['china-practice-test'], minutes: 15, why: '🚨 China practice test #1' },
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: 'Word match' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-compare'], minutes: 15, why: 'Fraction review' }
      ],
      '2027-01-21': [
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'Land & rulers' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'Inventions' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view' },
        { content: 'ela', learn: null, activities: ['ela-spelling-quiz'], minutes: 15, why: 'Spelling' }
      ],
      '2027-01-22': [
        { content: 'china', learn: null, activities: ['china-practice-test'], minutes: 15, why: '🚨 China practice test #2' },
        { content: 'watercycle', learn: null, activities: ['wc-quiz-1'], minutes: 15, why: 'Water cycle refresher' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Tenses' },
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Keep tables warm' }
      ],
      '2027-01-23': [
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: 'Weekend review' },
        { content: 'fractions', learn: null, activities: ['frac-quiz-basics'], minutes: 15, why: 'Fraction warm-up' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab' },
        { content: 'adaptations', learn: null, activities: ['ada-quiz'], minutes: 15, why: 'Science review' }
      ],
      '2027-01-24': [
        { content: 'china', learn: null, activities: ['china-practice-test'], minutes: 15, why: '🚨 Full China practice test!' },
        { content: 'times', learn: null, activities: ['times-match'], minutes: 15, why: 'Tables match' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlatives' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygons' }
      ]
    }
  },

  /* ============ WEEK OF JAN 25 – JAN 31: China test week ============ */
  {
    id: '2027-01-25', start: '2027-01-25', end: '2027-01-31', summary: '🏮 Ancient China Test this week! (Date TBD — newsletter was cut off.)',
    days: {
      '2027-01-25': [
        { content: 'china', learn: null, activities: ['china-practice-test'], minutes: 15, why: '🚨 Practice test — test is coming!' },
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Tables sprint' },
        { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab' },
        { content: 'data', learn: null, activities: ['data-quiz-2'], minutes: 15, why: 'Data analysis' }
      ],
      '2027-01-26': [
        { content: 'china', learn: 'china-learn-2', activities: ['china-quiz-geo'], minutes: 15, why: 'Emperors review' },
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: 'Word match' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Points of view' },
        { content: 'fractions', learn: null, activities: ['frac-shade-2'], minutes: 15, why: 'Shading challenge' }
      ],
      '2027-01-27': [
        { content: 'china', learn: 'china-learn-3', activities: ['china-quiz-life'], minutes: 15, why: 'Inventions review' },
        { content: 'times', learn: null, activities: ['times-quiz-2'], minutes: 15, why: 'Word problems' },
        { content: 'ela', learn: null, activities: ['ela-spelling-quiz'], minutes: 15, why: 'Spelling' },
        { content: 'watercycle', learn: null, activities: ['wc-match'], minutes: 15, why: 'Water cycle match' }
      ],
      '2027-01-28': [
        { content: 'china', learn: null, activities: ['china-practice-test'], minutes: 15, why: '🚨 Final China practice test!' },
        { content: 'ela', learn: null, activities: ['ela-super-quiz'], minutes: 15, why: 'Superlatives' },
        { content: 'times', learn: null, activities: ['times-match'], minutes: 15, why: 'Tables' },
        { content: 'geometry', learn: null, activities: ['geo-quiz'], minutes: 15, why: 'Polygons' }
      ],
      '2027-01-29': [
        { content: 'china', learn: null, activities: ['china-match'], minutes: 15, why: '🏮 Test day (if scheduled today) — confidence round!' },
        { content: 'fractions', learn: null, activities: ['frac-match-equals'], minutes: 15, why: 'Fraction match' },
        { content: 'ela', learn: null, activities: ['ela-vocab-match'], minutes: 15, why: 'Vocab' },
        { content: 'data', learn: null, activities: ['data-match'], minutes: 15, why: 'Data match' }
      ],
      '2027-01-30': [
        { content: 'fractions', learn: null, activities: ['frac-quiz-improper'], minutes: 15, why: 'Fraction review' },
        { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China refresher' },
        { content: 'ela', learn: null, activities: ['ela-tense-quiz'], minutes: 15, why: 'Tenses' },
        { content: 'adaptations', learn: null, activities: ['ada-match'], minutes: 15, why: 'Science match' }
      ],
      '2027-01-31': [
        { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Tables warm-up' },
        { content: 'data', learn: null, activities: ['data-quiz-1'], minutes: 15, why: 'Pictographs' },
        { content: 'ela', learn: null, activities: ['ela-pov-quiz'], minutes: 15, why: 'Storytellers' },
        { content: 'china', learn: null, activities: ['china-quiz-life'], minutes: 15, why: 'China review' }
      ]
    }
  }
];

/* Exam-eve ramp: the day before a test, that subject gets a second block
   (30 min of focus); a non-essential block is dropped to keep the day ~60 min. */
function examRamp(blocks, dateISO) {
  let out = blocks.slice();
  for (const e of EXAMS) {
    // distance from THIS day (not today) so ramps fire only on true exam-eves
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
    { content: 'times', learn: null, activities: ['times-quiz-1'], minutes: 15, why: 'Times tables' },
    { content: 'china', learn: null, activities: ['china-quiz-geo'], minutes: 15, why: 'China review' },
    { content: 'ela', learn: null, activities: ['ela-vocab-quiz'], minutes: 15, why: 'Vocab review' },
    { content: 'data', learn: null, activities: ['data-quiz-1'], minutes: 15, why: 'Data practice' }
  ];
  return { week: null, blocks: fallback };
}

function currentWeek() {
  const today = App.todayISO();
  for (const w of WEEKS) if (today >= w.start && today <= w.end) return w;
  return WEEKS[WEEKS.length - 1];
}
