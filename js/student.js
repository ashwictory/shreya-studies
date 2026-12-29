/* Student page logic. State machine: home → order → block(s) → done/lock. */
window.STUDENT_JS_VERSION = 3;
const S = (() => {
  const today = () => App.todayISO();
  const $ = sel => document.querySelector(sel);

  let settings, state, plan, progress;
  let mode = 'main'; // 'main' = today's hour, 'bonus' = extra missions from tomorrow's plan
  let blockUsed = []; // activity ids used in the current block (for bonus-round padding)

  async function boot() {
    await Store.init();
    settings = Store.get('settings') || {};
    if (settings.dailyMinutes == null) { settings = { dailyMinutes: 60, noSchool: [] }; Store.set('settings', settings); }
    state = Store.get('state') || {};
    if (!state.stars) { state = { stars: 0, streak: 0, lastCompleteDate: null, tvUnlockedFor: null, parentUnlockDate: null, retryQueue: {}, rewardChoices: {} }; Store.set('state', state); }
    if (!state.retryQueue) state.retryQueue = {};
    if (!state.rewardChoices) state.rewardChoices = {};
    // sanitize keys written with the old '#' separator (illegal in Firebase)
    for (const k of Object.keys(state.retryQueue)) {
      if (k.includes('#')) { state.retryQueue[k.replace(/#/g, '~')] = state.retryQueue[k]; delete state.retryQueue[k]; }
    }
    const rewards = Store.get('rewards');
    if (!Array.isArray(rewards)) Store.set('rewards', [
      { id: 'tv', name: 'TV time', icon: '📺', starCost: 0 },
      { id: 'dinner', name: 'Special dinner', icon: '🍽️', starCost: 0 },
      { id: 'restaurant', name: 'Restaurant dinner', icon: '🍴', starCost: 0, perfectOnly: true }
    ]);
    else if (!rewards.some(r => r.id === 'restaurant')) { rewards.push({ id: 'restaurant', name: 'Restaurant dinner', icon: '🍴', starCost: 0, perfectOnly: true }); Store.set('rewards', rewards); }
    // persistent home button (so she's never stuck on a screen)
    document.addEventListener('click', e => {
      if (e.target.closest('.home-fab')) {
        if (confirm('Go home? Finished missions are saved.')) { mode = 'main'; renderHome(); }
      }
    });
    if (new URLSearchParams(location.search).has('debug')) {
      window.__test = { renderRewardChoice: () => renderRewardChoice(1), Store, stateRef: () => state };
    }
    render();
  }

  function saveProgress() {
    Store.set((mode === 'bonus' ? 'progress-bonus/' : 'progress/') + today(), progress);
  }
  function saveState() { Store.set('state', state); }

  function chosenNames(chosen) {
    const rewards = Store.get('rewards') || [];
    const ids = Array.isArray(chosen) ? chosen : (chosen === 'both' ? rewards.filter(r => !r.perfectOnly).map(r => r.id) : [chosen]);
    return ids.map(id => { const r = rewards.find(x => x.id === id); return r ? r.icon + ' ' + r.name : id; }).join(' + ');
  }

  function isNoSchool() { return (settings.noSchool || []).includes(today()); }
  function isDoneToday() { return mode === 'main' && progress && progress.completed; }
  function parentUnlocked() { return state.parentUnlockDate === today(); }
  function bonusRecord() { return Store.get('progress-bonus/' + today()); }
  function bonusDone() { const b = bonusRecord(); return b && b.completed; }
  function isLocked() {
    return isDoneToday() && !parentUnlocked();
  }
  function skippedToday() { return progress && progress.skipped; }

  /* Mascot + clouds (visual friendliness) */
  const BAO_SVG = `<svg viewBox="0 0 100 100" class="bao-svg" aria-label="Bao the squishy dumpling">
  <ellipse cx="50" cy="60" rx="38" ry="30" fill="#fff7ec" stroke="#e5c9a0" stroke-width="3"/>
  <path d="M24 46 Q31 22 50 22 Q69 22 76 46" fill="#fff7ec" stroke="#e5c9a0" stroke-width="3"/>
  <path d="M39 25 L42 42 M50 22 L50 40 M61 25 L58 42" stroke="#e5c9a0" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  <ellipse cx="38" cy="58" rx="4" ry="5.5" fill="#3a2e5c"/>
  <ellipse cx="62" cy="58" rx="4" ry="5.5" fill="#3a2e5c"/>
  <circle cx="39.5" cy="56" r="1.4" fill="#fff"/>
  <circle cx="63.5" cy="56" r="1.4" fill="#fff"/>
  <ellipse cx="27" cy="68" rx="6" ry="3.5" fill="#ffb9c1" opacity=".85"/>
  <ellipse cx="73" cy="68" rx="6" ry="3.5" fill="#ffb9c1" opacity=".85"/>
  <path d="M44 68 Q50 74 56 68" stroke="#3a2e5c" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;
const MASCOTS = ['🦊', '🐨', '🦉', '🐼', '🐙', '🦄', '🐸', '🦁', 'BAO'];
  function addClouds() {
    if (document.querySelector('.cloud')) return;
    document.body.insertAdjacentHTML('beforeend',
      '<div class="cloud c1">☁️</div><div class="cloud c2">☁️</div>');
  }
  function mascotOf(todayISO) {
    if (todayISO === '2026-12-14') return 'BAO'; // special Bao day
    const n = new Date(todayISO + 'T12:00:00').getDate();
    return MASCOTS[n % MASCOTS.length];
  }
  function mascotSays() {
    if (isDoneToday()) return 'You finished today! I am SO proud of you! 🎉';
    if (state.tvUnlockedFor === today()) return 'TV time is unlocked today — wheee!';
    const e = EXAMS.map(x => ({ ...x, d: App.daysUntil(x.date) })).filter(x => x.d >= 0).sort((a, b) => a.d - b.d)[0];
    if (e && e.d <= 10) return `${e.icon} Your ${e.label.toLowerCase()} is in ${e.d} day${e.d === 1 ? '' : 's'} — let’s get ready!`;
    return 'Ready for today’s missions? Let’s go!';
  }
  function confetti() {
    const bits = ['⭐', '🎉', '✨', '🌟', '🎊', '💛'];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('div');
      c.className = 'confetti';
      c.textContent = bits[i % bits.length];
      c.style.left = Math.random() * 100 + 'vw';
      c.style.animationDuration = 2.2 + Math.random() * 2 + 's';
      c.style.animationDelay = Math.random() * 0.8 + 's';
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 6000);
    }
  }

  /* ---------------- HOME ---------------- */
  function render() {
    progress = Store.get('progress/' + today());
    if (progress && !progress.blocksDone) { progress.blocksDone = []; progress.answers = progress.answers || {}; progress.reflection = progress.reflection || {}; }
    if (progress && progress.blocksDone && !progress.blocksCompleted) {
      progress.blocksCompleted = [...new Set(progress.blocksDone.map(d => d.blockIndex).filter(x => x >= 0))];
    }
    if (progress && progress.blocksDone) saveProgress();
    if (isDoneToday() && !parentUnlocked()) return renderDoneScreen(true);
    if (isDoneToday() && parentUnlocked() && !((state.rewardChoices || {})[today()])) return renderRewardChoice(0);
    if (skippedToday() && !parentUnlocked()) return renderSkipped();
    if (mode === 'main' && progress && progress.blocksDone && progress.blocksDone.length > 0 && !isDoneToday()) {
      if (!plan) return startDay(); // refresh mid-day: rebuild the saved plan
      return renderOrder(true);
    }
    renderHome();
  }

  function renderHome() {
    addClouds();
    const doneToday = isDoneToday();
    const tvToday = state.tvUnlockedFor === today();
    const tvTmrw = doneToday && state.tvUnlockedFor === App.isoAdd(today(), 1);
    const exams = EXAMS.map(e => {
      const d = App.daysUntil(e.date);
      if (d < 0) return '';
      return `<div class="exam-badge"><span class="exam-icon">${e.icon}</span> ${App.esc(e.label)}: ` +
        (d === 0 ? '<b>TODAY!</b>' : d === 1 ? '<b>tomorrow!</b>' : `in <b>${d} days</b>`) + '</div>';
    }).join('');

    let rewardLine;
    const chosen = (state.rewardChoices || {})[today()];
    const rewards = Store.get('rewards') || [];
    const opts = rewards.map(r => `${r.icon} ${r.name}`).join(' or ');
    if (chosen) rewardLine = `🎁 Today's reward: ${chosenNames(chosen)}!`;
    else if (doneToday) rewardLine = '🎁 Time to pick your reward!';
    else rewardLine = `Finish your missions, then pick your reward: ${opts}!`;

    $('#app').innerHTML = `
      <header class="home-head">
        <div class="date-pill">${App.dayName(today())} · ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
        <div class="stats"><span class="streak">🔥 ${state.streak}</span><span class="stars">⭐ ${state.stars}</span></div>
      </header>
      <div class="mascot-row">
        <div class="mascot" id="mascot">${mascotOf(today()) === 'BAO' ? BAO_SVG : mascotOf(today())}</div>
        <div class="bubble">${App.esc(mascotSays())}</div>
      </div>
      ${tvToday ? `<div class="tv-banner">📺 TV time is unlocked today — enjoy!</div>` : ''}
      <section class="hero card">
        <h1>${doneToday ? 'Today’s mission: COMPLETE! 🎉' : 'Ready for today’s mission?'}</h1>
        <p class="mission-sub">${doneToday ? 'See you tomorrow, superstar!' : `${planMinutes()} minutes · ${blockCount()} missions · pick your own order`}</p>
        ${doneToday && bonusDone() ? '' : `<button id="startBtn" class="big-btn">${doneToday ? (parentUnlocked() ? '🎁 Bonus missions!' : 'See my stars') : '▶ Start today’s missions!'}</button>`}
        ${!doneToday ? '<button id="skipBtn" class="link-btn">Rough day — take a break today</button>' : ''}
        <p class="reward-line">${rewardLine}</p>
      </section>
      ${doneToday && parentUnlocked() && !bonusDone() ? `<div class="bonus-banner">🎁 Your grown-up unlocked BONUS missions from tomorrow — extra stars to win!</div>` : ''}
      <div class="exams">${exams}</div>
      <a class="parent-link" href="parent.html">Parent corner</a>`;
    $('#startBtn').onclick = () => {
      if (isDoneToday()) {
        if (parentUnlocked() && !bonusDone()) startBonus();
        else renderDoneScreen(false);
      } else startDay();
    };
    const masc = document.getElementById('mascot');
    if (masc) masc.onclick = () => { App.speak(mascotSays()); masc.style.animation = 'none'; void masc.offsetWidth; masc.style.animation = ''; };
    if ($('#skipBtn')) $('#skipBtn').onclick = skipDay;
  }

  function planMinutes() {
    if (!plan) return (settings && settings.dailyMinutes) || 60;
    return plan.blocks.reduce((s, b) => s + b.minutes, 0);
  }
  function blockCount() { return plan ? plan.blocks.length : 4; }

  /* ---------------- START DAY / ORDER PICKER ---------------- */
  function startDay() {
    if (progress && progress.planBlocks && progress.blocksDone && progress.blocksDone.length > 0 && !progress.completed) {
      plan = { blocks: progress.planBlocks }; // resume the exact same mission order
      return renderOrder(true);
    }
    const p = getPlanForDate(today());
    plan = { blocks: App.shuffle(p.blocks), week: p.week };
    if (!progress) {
      progress = { startedAt: new Date().toISOString(), blocksDone: [], answers: {}, reflection: {}, completed: false, skipped: false };
    }
    progress.planBlocks = plan.blocks;
    saveProgress();
    renderOrder(false);
  }

  function renderOrder(resuming) {
    const completedSet = new Set(progress.blocksCompleted || []);
    if (completedSet.size >= blockCount() && !progress.completed) return renderTeachback();
    const doneMin = doneMinutes();
    const total = planMinutes();
    const done = progress.blocksDone.length;
    $('#app').innerHTML = `
      <header class="home-head">
        <div class="date-pill">Mission ${done + 1} of ${blockCount()}</div>
        <div class="stats"><span class="streak">🔥 ${state.streak}</span><span class="stars">⭐ ${state.stars}</span></div>
      </header>
      <h1 class="page-title">${resuming ? 'Welcome back! Pick your next mission' : 'Pick your first mission!'}</h1>
      <p class="sub">${total} minutes today · ${done} finished</p>
      <div class="hour-bar" title="Your hour of super learning"><div class="hour-fill" style="width:${Math.min(100, Math.round(100 * doneMin / total))}%">${doneMin > 0 ? doneMin + ' min' : ''}</div></div>
      ${retryCard()}
      <div class="block-grid">
        ${plan.blocks.map((b, i) => blockCard(b, i)).join('')}
      </div>
      <button class="home-fab" title="Home">🏠</button>
      <button id="skipBtn" class="link-btn">Rough day — take a break today</button>`;
    plan.blocks.forEach((b, i) => {
      const el = document.getElementById('block-' + i);
      if (el && !el.classList.contains('done')) el.onclick = () => runBlock(i);
    });
    const rc = document.getElementById('retry-card');
    if (rc) rc.onclick = runRetry;
    $('#skipBtn').onclick = skipDay;
  }

  function blockCard(b, i) {
    const done = progress.blocksDone.some(d => d.blockIndex === i);
    const c = CONTENT[b.content];
    const cls = done ? 'block-card done' : 'block-card';
    return `<div id="block-${i}" class="${cls}">
      <div class="block-icon" style="background:${c.color}">${c.icon}</div>
      <div class="block-name">${c.label}</div>
      <div class="block-mins">${b.minutes} min ${done ? '✅' : ''}</div>
    </div>`;
  }

  function doneMinutes() {
    return progress.elapsedMinutes || 0;
  }

  /* Catch-up card: up to 3 questions she missed on earlier days come back. */
  function retryCard() {
    const ids = Object.keys(state.retryQueue).slice(0, 3);
    if (!ids.length || progress.blocksDone.some(d => d.activityId === 'catchup')) return '';
    return `<div class="block-card" id="retry-card" style="grid-column: 1 / -1">
      <div class="block-icon" style="background:#ffd93d">🎯</div>
      <div class="block-name">Catch-up question${ids.length > 1 ? 's' : ''}</div>
      <div class="block-mins">beat the ones that tricked you!</div>
    </div>`;
  }

  function runRetry() {
    const queue = state.retryQueue;
    const ids = Object.keys(queue).slice(0, 3);
    let idx = 0, right = 0;
    const draw = () => {
      if (idx >= ids.length) {
        ids.forEach(id => { if (progress.answers['catchup~' + id]) delete queue[id]; });
        saveState();
        progress.blocksDone.push({ blockIndex: -1, content: 'fractions', activityId: 'catchup', minutes: 0, right, wrong: ids.length - right });
        saveProgress();
        return renderOrder(true);
      }
      const id = ids[idx], q = queue[id];
      const choices = App.shuffle(q.choices.map((c, ci) => ({ c, ci })));
      $('#app').innerHTML = `
        <div class="card quiz-card">
          <div class="quiz-count">🎯 Catch-up!</div>
          <h2>${App.esc(q.q)}</h2>
          <div class="choices">${choices.map(ch => `<button class="choice" data-ci="${ch.ci}">${App.esc(ch.c)}</button>`).join('')}</div>
          <div id="feedback"></div>
        </div>`;
      document.querySelectorAll('.choice').forEach(btn => btn.onclick = () => {
        if (btn.disabled) return;
        document.querySelectorAll('.choice').forEach(x => x.disabled = true);
        const ok = Number(btn.dataset.ci) === q.answer;
        btn.classList.add(ok ? 'right' : 'wrongpick');
        if (ok) right++;
        $('#feedback').innerHTML = ok
          ? `<div class="fb good">✅ You beat it! ${App.esc(q.explain)}</div>`
          : `<div class="fb oops">🙈 The answer is <b>${App.esc(q.choices[q.answer])}</b>. ${App.esc(q.explain)}</div>`;
        progress.answers['catchup~' + id] = ok; saveProgress();
        const nxt = document.createElement('button');
        nxt.className = 'big-btn'; nxt.textContent = 'Next →';
        nxt.onclick = () => { idx++; draw(); };
        $('#feedback').appendChild(nxt);
      });
    };
    draw();
  }

  /* ---------------- BLOCK RUNNER ---------------- */
  // Timescale for tests: ?debug=1 makes timers run 50x faster.
  const SCALE = new URLSearchParams(location.search).has('debug') ? 1 / 50 : 1;

  function runBlock(i) {
    App.stop();
    const b = plan.blocks[i];
    const c = CONTENT[b.content];
    const startedAt = Date.now();
    let remaining = b.minutes * 60 * SCALE;
    const timerId = setInterval(() => {
      remaining--;
      const el = $('#ring-time');
      if (!el) { clearInterval(timerId); return; }
      el.textContent = fmt(remaining / SCALE / 60);
      if (remaining <= 0) { clearInterval(timerId); blockTimeout(i, b, startedAt); }
    }, 1000);

    const learn = b.learn ? c.learn[b.learn] : null;
    const activityId = b.activities[0];
    blockUsed = [activityId];
    $('#app').innerHTML = `
      <div class="runner-head">
        <div class="ring"><span id="ring-time">${fmt(b.minutes)}</span><small>min left</small></div>
        <div class="runner-title"><span class="block-icon" style="background:${c.color}">${c.icon}</span>
          <div><h1>${App.esc(c.label)}</h1><p class="why">${App.esc(b.why)}</p></div>
        </div>
      </div>
      <div id="stage"></div>
      <button class="home-fab" title="Home">🏠</button>`;

    const stage = $('#stage');
    if (learn) {
      stage.innerHTML = `
        <div class="card learn-card">
          <h2>${App.esc(learn.title)}</h2>
          <div class="learn-body">${learn.html}</div>
          <button class="big-btn read-btn" id="readBtn">🔊 Read it to me</button>
        </div>
        <button id="gotIt" class="big-btn">Got it! Let’s practice →</button>`;
      $('#gotIt').onclick = () => startActivity(i, b, activityId, startedAt, timerId);
      $('#readBtn').onclick = () => playLearnAudio(b.learn);
    } else {
      startActivity(i, b, activityId, startedAt, timerId);
    }
  }

  /* Narration: pre-recorded ElevenLabs audio; tap again to stop; live TTS karaoke as fallback. */
  let currentAudio = null;
  function playLearnAudio(learnId) {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; return; }
    const a = new Audio('audio/' + learnId + '.mp3');
    currentAudio = a;
    let fell = false;
    const fallback = () => {
      if (fell || currentAudio !== a) return;
      fell = true; currentAudio = null;
      App.readLesson('.learn-body');
    };
    a.onerror = fallback;
    a.onended = () => { if (currentAudio === a) currentAudio = null; };
    a.play().catch(fallback);
  }
  function stopAudio() {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
  }

  function fmt(mins) { return Math.max(0, Math.ceil(mins)).toString(); }

  function blockTimeout() {
    // Time's up, but she keeps going — the ring just stops. No skipping her work.
    const toast = document.createElement('div');
    toast.className = 'time-toast';
    toast.textContent = '⏰ You’re doing great — take your time!';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  function startActivity(i, b, activityId, startedAt, timerId) {
    const act = CONTENT[b.content].activities[activityId];
    if (!act) return finishBlock(i, b, startedAt, timerId);
    if (act.type === 'quiz') return runQuiz(i, b, activityId, act, startedAt, timerId);
    if (act.type === 'match') return runMatch(i, b, activityId, act, startedAt, timerId);
    if (act.type === 'shade') return runShade(i, b, activityId, act, startedAt, timerId);
    if (act.type === 'picto') return runPicto(i, b, activityId, act, startedAt, timerId);
    finishBlock(i, b, startedAt, timerId);
  }

  function runQuiz(i, b, activityId, act, startedAt, timerId) {
    const questions = App.shuffle(act.questions.map((q, qi) => ({ ...q, qi })));
    let idx = 0, right = 0, wrong = 0;
    const stage = $('#stage');
    function draw() {
      if (idx >= questions.length) {
        saveBlockResult(i, b, activityId, startedAt, { right, wrong });
        return finishWithPadding(i, b, startedAt, timerId);
      }
      const q = questions[idx];
      const choices = App.shuffle(q.choices.map((c, ci) => ({ c, ci })));
      stage.innerHTML = `
        <div class="card quiz-card">
          <div class="quiz-count">${idx + 1} / ${questions.length} <button class="listen-btn" id="listenBtn" title="Read the question to me">🔊 Listen</button></div>
          <h2>${App.esc(q.q)}</h2>
          <div class="choices">${choices.map(ch => `<button class="choice" data-ci="${ch.ci}">${App.esc(ch.c)}</button>`).join('')}</div>
          <div id="feedback"></div>
        </div>`;
      $('#listenBtn').onclick = () =>
        App.speak(q.q + '. Your choices: ' + choices.map(ch => ch.c).join('. '));
      stage.querySelectorAll('.choice').forEach(btn => btn.onclick = () => {
        if (btn.disabled) return;
        stage.querySelectorAll('.choice').forEach(x => x.disabled = true);
        const ok = Number(btn.dataset.ci) === q.answer;
        btn.classList.add(ok ? 'right' : 'wrongpick');
        const fb = $('#feedback');
        if (ok) {
          right++;
          fb.innerHTML = `<div class="fb good">✅ Yes! ${App.esc(q.explain)}</div>`;
          App.speak('Correct! ' + q.explain);
        } else {
          wrong++;
          stage.querySelectorAll('.choice').forEach(x => { if (Number(x.dataset.ci) === q.answer) x.classList.add('right'); });
          fb.innerHTML = `<div class="fb oops">🙈 Not quite — the answer is <b>${App.esc(q.choices[q.answer])}</b>. ${App.esc(q.explain)}</div>`;
          App.speak('Not quite. The answer is ' + q.choices[q.answer] + '. ' + q.explain);
          if (act.practice !== true) {
            state.retryQueue[activityId + '~' + q.qi] = { subject: b.content, q: q.q, choices: q.choices, answer: q.answer, explain: q.explain, added: today() };
            saveState();
          }
        }
        progress.answers[activityId + '~' + q.qi] = ok; saveProgress();
        const nxt = document.createElement('button');
        nxt.className = 'big-btn'; nxt.textContent = idx + 1 < questions.length ? 'Next question →' : 'Finish mission 🎉';
        nxt.onclick = () => { idx++; draw(); };
        fb.appendChild(nxt);
      });
    }
    draw();
  }

  function runMatch(i, b, activityId, act, startedAt, timerId) {
    const left = App.shuffle(act.pairs.map((p, pi) => ({ t: p[0], pi })));
    const right = App.shuffle(act.pairs.map((p, pi) => ({ t: p[1], pi })));
    let sel = null, solved = 0, tries = 0;
    const stage = $('#stage');
    function draw() {
      stage.innerHTML = `
        <div class="card match-card">
          <h2>${App.esc(act.title)}</h2><p class="sub">${App.esc(act.instructions)}</p>
          <div class="match-cols">
            <div class="match-col">${left.map((l, li) => `<button class="mtile" data-side="l" data-i="${li}">${App.esc(l.t)}</button>`).join('')}</div>
            <div class="match-col">${right.map((r, ri) => `<button class="mtile" data-side="r" data-i="${ri}">${App.esc(r.t)}</button>`).join('')}</div>
          </div>
          <div id="match-fb" class="sub"></div>
        </div>`;
      stage.querySelectorAll('.mtile').forEach(tile => tile.onclick = () => {
        if (tile.classList.contains('solved')) return;
        const side = tile.dataset.side;
        if (sel && sel.el === tile) { tile.classList.remove('sel'); sel = null; return; }
        if (!sel || sel.side === side) {
          stage.querySelectorAll('.mtile.sel').forEach(x => x.classList.remove('sel'));
          sel = { side, i: Number(tile.dataset.i), el: tile };
          tile.classList.add('sel');
          return;
        }
        tries++;
        const lItem = side === 'l' ? { i: Number(tile.dataset.i) } : sel;
        const rItem = side === 'l' ? sel : { i: Number(tile.dataset.i) };
        sel.el.classList.remove('sel');
        tile.classList.remove('sel');
        sel = null;
        if (left[lItem.i].pi === right[rItem.i].pi) {
          stage.querySelectorAll('.mtile.sel').forEach(x => x.classList.remove('sel'));
          const lTiles = stage.querySelectorAll('.match-col:first-child .mtile');
          const rTiles = stage.querySelectorAll('.match-col:last-child .mtile');
          lTiles[lItem.i].classList.add('solved');
          rTiles[rItem.i].classList.add('solved');
          solved++;
          $('#match-fb').textContent = `${solved} / ${act.pairs.length} matched! 🎉`;
          if (solved === act.pairs.length) {
            saveBlockResult(i, b, activityId, startedAt, { right: act.pairs.length, wrong: Math.max(0, tries - act.pairs.length) });
            setTimeout(() => finishWithPadding(i, b, startedAt, timerId), 700);
          }
        } else {
          $('#match-fb').textContent = 'Hmm, not a pair — try again! 🤔';
        }
      });
    }
    draw();
  }

  /* Interactive shading: tap the parts to show the fraction, then check. */
  function runShade(i, b, activityId, act, startedAt, timerId) {
    const questions = App.shuffle(act.questions.map(q => Object.assign({}, q)));
    let idx = 0, right = 0, wrong = 0;
    const stage = $('#stage');
    function draw() {
      if (idx >= questions.length) {
        saveBlockResult(i, b, activityId, startedAt, { right, wrong });
        return finishWithPadding(i, b, startedAt, timerId);
      }
      const q = questions[idx];
      let partsHtml;
      if (q.shape === 'circle') {
        const wedges = [];
        const step = 360 / q.parts;
        for (let k = 0; k < q.parts; k++) {
          const a1 = (-90 + k * step) * Math.PI / 180;
          const a2 = (-90 + (k + 1) * step) * Math.PI / 180;
          const x1 = 60 + 48 * Math.cos(a1), y1 = 60 + 48 * Math.sin(a1);
          const x2 = 60 + 48 * Math.cos(a2), y2 = 60 + 48 * Math.sin(a2);
          wedges.push(`<path class="shade-part" data-k="${k}" d="M60 60 L ${x1.toFixed(1)} ${y1.toFixed(1)} A 48 48 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" />`);
        }
        partsHtml = `<svg viewBox="0 0 120 120" class="shade-svg">${wedges.join('')}</svg>`;
      } else {
        partsHtml = `<div class="shade-bar">${Array.from({ length: q.parts }, (_, k) => `<button class="shade-part shade-rect" data-k="${k}"></button>`).join('')}</div>`;
      }
      stage.innerHTML = `
        <div class="card quiz-card">
          <div class="quiz-count">${idx + 1} / ${questions.length}</div>
          <h2>${App.esc(q.label)}</h2>
          <p class="sub dark">Tap the parts to shade <b>${App.esc(q.label)}</b>, then check!</p>
          ${partsHtml}
          <div id="feedback"></div>
        </div>`;
      const sel = new Set();
      stage.querySelectorAll('.shade-part').forEach(p => p.addEventListener('click', () => {
        const k = Number(p.dataset.k);
        if (sel.has(k)) { sel.delete(k); p.classList.remove('on'); }
        else { sel.add(k); p.classList.add('on'); }
      }));
      const check = document.createElement('button');
      check.className = 'big-btn'; check.textContent = 'Check my shading! ✔';
      check.onclick = () => {
        stage.querySelectorAll('.shade-part').forEach(x => x.disabled = true);
        const ok = sel.size === q.shade;
        if (ok) right++; else wrong++;
        const fb = $('#feedback');
        fb.innerHTML = ok
          ? `<div class="fb good">✅ Perfect! ${q.shade} of ${q.parts} parts = ${q.label}!</div>`
          : `<div class="fb oops">🙈 You shaded ${sel.size}, but ${q.label} means <b>${q.shade} of ${q.parts}</b> parts. Try to spot the pattern!</div>`;
        App.speak(ok ? 'Perfect! ' + q.shade + ' of ' + q.parts + ' parts.' : q.label + ' means ' + q.shade + ' of ' + q.parts + ' parts.');
        const nxt = document.createElement('button');
        nxt.className = 'big-btn'; nxt.textContent = idx + 1 < questions.length ? 'Next →' : 'Finish mission 🎉';
        nxt.onclick = () => { idx++; draw(); };
        fb.appendChild(nxt);
      };
      stage.querySelector('.quiz-card').appendChild(check);
    }
    draw();
  }

  /* Pictograph activity: a real graph card stays on screen while she answers
     a series of questions about it. */
  function runPicto(i, b, activityId, act, startedAt, timerId) {
    const questions = App.shuffle(act.questions.map(q => Object.assign({}, q)));
    let idx = 0, right = 0, wrong = 0;
    const stage = $('#stage');
    function graphHtml() {
      const rows = act.rows.map(r =>
        `<div class="picto-row"><span class="picto-label">${App.esc(r.label)}</span>` +
        `<span class="picto-syms">${r.sym.repeat(r.count)}</span></div>`).join('');
      return `<div class="card picto-card">
        <div class="picto-title">${App.esc(act.title)}</div>
        <div class="picto-key">KEY: ${act.rows[0].sym} = ${act.key} ${act.unit || 'votes'}</div>
        <div class="picto-note">Every picture in this graph is worth the same — ${act.rows[0].sym} = ${act.key}!</div>
        ${rows}
      </div>`;
    }
    function draw() {
      if (idx >= questions.length) {
        saveBlockResult(i, b, activityId, startedAt, { right, wrong });
        return finishWithPadding(i, b, startedAt, timerId);
      }
      const q = questions[idx];
      const choices = App.shuffle(q.choices.map((c, ci) => ({ c, ci })));
      stage.innerHTML = graphHtml() + `
        <div class="card quiz-card">
          <div class="quiz-count">${idx + 1} / ${questions.length} <button class="listen-btn" id="listenBtn">🔊 Listen</button></div>
          <h2>${App.esc(q.q)}</h2>
          <div class="choices">${choices.map(ch => `<button class="choice" data-ci="${ch.ci}">${App.esc(ch.c)}</button>`).join('')}</div>
          <div id="feedback"></div>
        </div>`;
      $('#listenBtn').onclick = () => App.speak('Look at the graph. ' + q.q + '. Your choices: ' + choices.map(ch => ch.c).join('. '));
      stage.querySelectorAll('.choice').forEach(btn => btn.onclick = () => {
        if (btn.disabled) return;
        stage.querySelectorAll('.choice').forEach(x => x.disabled = true);
        const ok = Number(btn.dataset.ci) === q.answer;
        btn.classList.add(ok ? 'right' : 'wrongpick');
        if (ok) right++; else wrong++;
        const fb = $('#feedback');
        fb.innerHTML = ok
          ? `<div class="fb good">✅ Yes! ${App.esc(q.explain)}</div>`
          : `<div class="fb oops">🙈 Not quite — ${App.esc(q.explain)}</div>`;
        App.speak((ok ? 'Correct! ' : 'Not quite. ') + q.explain);
        if (!ok && !act.practice) {
          state.retryQueue[activityId + '~' + q.qi] = { subject: b.content, q: q.q, choices: q.choices, answer: q.answer, explain: q.explain, added: today() };
          saveState();
        }
        progress.answers[activityId + '~' + q.qi] = ok; saveProgress();
        const nxt = document.createElement('button');
        nxt.className = 'big-btn'; nxt.textContent = idx + 1 < questions.length ? 'Next question →' : 'Finish mission 🎉';
        nxt.onclick = () => { idx++; draw(); };
        fb.appendChild(nxt);
      });
    }
    draw();
  }

  function saveBlockResult(i, b, activityId, startedAt, score) {
    progress.blocksDone.push({ blockIndex: i, content: b.content, activityId, right: score.right, wrong: score.wrong });
    if (!progress.blocksCompleted) progress.blocksCompleted = [];
    if (!progress.blocksCompleted.includes(i)) progress.blocksCompleted.push(i);
    progress.elapsedMinutes = Math.round((Date.now() - new Date(progress.startedAt).getTime()) / 60000 / SCALE);
    saveProgress();
  }

  /* If she finishes a block's activities early, add a bonus round from the
     same subject until the block's time is well used. */
  function finishWithPadding(i, b, startedAt, timerId) {
    const remaining = b.minutes * 60000 * SCALE - (Date.now() - startedAt);
    const pool = Object.keys(CONTENT[b.content].activities)
      .filter(a => !blockUsed.includes(a) && !CONTENT[b.content].activities[a].practice);
    if (remaining > 180000 * SCALE && pool.length) {
      const next = pool[Math.floor(Math.random() * pool.length)];
      blockUsed.push(next);
      const t = document.createElement('div');
      t.className = 'time-toast';
      t.textContent = '⚡ Bonus round — you’re on fire!';
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2500);
      return startActivity(i, b, next, startedAt, timerId);
    }
    finishBlock(i, b, startedAt, timerId);
  }

  /* ---------------- BRAIN BREAK / NEXT ---------------- */
  const BREAKS = [
    ['🤸 10 jumping jacks', 'Count them out loud!'],
    ['🐢 Stretch to the sky, then touch your toes', 'Twice each!'],
    ['🕺 Silly dance party', 'Show off your best move!'],
    ['🦘 Hop like a kangaroo', 'Ten bouncy hops!'],
    ['🎈 Pretend to keep a balloon in the air', 'Don’t let it drop!']
  ];

  function finishBlock(i, b, startedAt, timerId) {
    App.stop();
    stopAudio();
    if (timerId) clearInterval(timerId);
    const completedBlocks = progress.blocksCompleted || progress.blocksDone.map(d => d.blockIndex);
    const isLast = new Set(completedBlocks).size >= blockCount();
    if (isLast) return mode === 'bonus' ? bonusComplete() : renderTeachback();
    const brk = BREAKS[Math.floor(Math.random() * BREAKS.length)];
    $('#app').innerHTML = `
      <div class="card break-card">
        <h1>Brain break! 🧠⚡</h1>
        <p class="break-big">${brk[0]}</p>
        <p class="sub">${brk[1]}</p>
        <div id="breakTimer" class="break-timer">120</div>
        <button id="breakDone" class="big-btn">Done moving! Next mission →</button>
      </div>`;
    let left = 120 * SCALE;
    const t = setInterval(() => {
      left--;
      const el = $('#breakTimer'); if (!el) { clearInterval(t); return; }
      el.textContent = Math.max(0, Math.ceil(left / SCALE));
      if (left <= 0) clearInterval(t);
    }, 1000);
    $('#breakDone').onclick = () => { clearInterval(t); renderOrder(true); };
  }

  /* ---------------- TEACHBACK + DONE ---------------- */
  function renderTeachback() {
    $('#app').innerHTML = `
      <div class="card">
        <h1>Tell your grown-up! 🗣️</h1>
        <p class="sub">Type (or ask them to help) what you learned today:</p>
        <label class="tb-label">🌟 The coolest thing I learned today…</label>
        <textarea id="tb1" rows="2" placeholder="Today I learned…"></textarea>
        <label class="tb-label">🤔 Something that was tricky…</label>
        <textarea id="tb2" rows="2" placeholder="It was tricky when…"></textarea>
        <button id="tbDone" class="big-btn">All done! 🎉</button>
      </div>`;
    $('#tbDone').onclick = () => {
      progress.reflection = { cool: $('#tb1').value, tricky: $('#tb2').value };
      completeDay();
    };
  }

  function completeDay() {
    progress.completed = true;
    const right = progress.blocksDone.reduce((s, b) => s + (b.right || 0), 0);
    const earned = 10 + right;
    state.stars += earned;
    const yesterday = App.isoAdd(today(), -1);
    state.streak = state.lastCompleteDate === yesterday ? state.streak + 1
      : state.lastCompleteDate === today() ? state.streak : 1;
    state.lastCompleteDate = today();
    saveProgress(); saveState();
    renderRewardChoice(earned);
  }

  /* Reward choice: she picks ONE (or both on a perfect day). */
  function renderRewardChoice(earned) {
    addClouds();
    confetti();
    const rewards = Store.get('rewards') || [];
    const answers = Object.values(progress.answers || {});
    const perfect = answers.length > 0 && !answers.includes(false);
    const shown = rewards.filter(r => !r.perfectOnly);
    $('#app').innerHTML = `
      <div class="card pick-card">
        <h1>Choose your reward! 🎁</h1>
        <p class="sub dark">You finished today’s missions — pick <b>one</b>:</p>
        <div class="pick-grid">
          ${shown.map(r => `<button class="pick" data-id="${r.id}"><span class="pick-icon">${r.icon}</span><span>${App.esc(r.name)}</span></button>`).join('')}
        </div>
        ${perfect ? '<button class="perfect-banner" id="perfectNote">🌟 PERFECT DAY — every answer right on the first try! Restaurant dinner 🍴 is unlocked too!</button>'
                  : '<p class="sub dark">Get every answer right on the first try to unlock 🍴 Restaurant dinner too!</p>'}
      </div>`;
    document.querySelectorAll('.pick').forEach(btn => btn.onclick = () =>
      chooseReward(perfect ? [btn.dataset.id, 'restaurant'] : [btn.dataset.id], earned));
  }

  function chooseReward(ids, earned) {
    state.rewardChoices[today()] = ids;
    if (ids.includes('tv')) state.tvUnlockedFor = App.isoAdd(today(), 1);
    saveState();
    renderDoneScreen(false, earned);
  }

  /* Bonus missions (parent unlock): tomorrow's plan, today. */
  function startBonus() {
    mode = 'bonus';
    const existing = Store.get('progress-bonus/' + today());
    if (existing && existing.planBlocks) {
      plan = { blocks: existing.planBlocks };
      progress = existing;
    } else {
      const p = getPlanForDate(App.isoAdd(today(), 1));
      plan = { blocks: App.shuffle(p.blocks), week: p.week };
      progress = existing ||
        { startedAt: new Date().toISOString(), blocksDone: [], answers: {}, reflection: {}, completed: false, skipped: false };
      progress.planBlocks = plan.blocks;
      saveProgress();
    }
    renderOrder(false);
  }

  function bonusComplete() {
    progress.completed = true;
    const right = progress.blocksDone.reduce((s, b) => s + (b.right || 0), 0);
    const earned = 5 + right;
    state.stars += earned;
    saveProgress(); saveState();
    confetti();
    $('#app').innerHTML = `
      <div class="celebrate">
        <div class="celebrate-emoji">🌟</div>
        <h1>BONUS complete!</h1>
        <p class="sub">Extra missions done — <b>${earned} more stars</b>! You’re unstoppable!</p>
        <p class="sub small">⭐ Star total: ${state.stars}</p>
        <a class="parent-link" href="parent.html">Parent corner</a>
      </div>`;
    mode = 'main';
  }

  function renderDoneScreen(locked, earned) {
    addClouds();
    const total = (progress && progress.blocksDone ? progress.blocksDone.reduce((s, b) => s + (b.right || 0), 0) : 0);
    if (!locked) confetti();
    const chosenId = (state.rewardChoices || {})[today()];
    const chosenText = chosenId ? chosenNames(chosenId) : '';
    $('#app').innerHTML = locked ? `
      <div class="lock-screen">
        <div class="lock-emoji">🔒</div>
        <h1>All done for today!</h1>
        <p class="sub">You earned <b>${total + 10} stars</b> today. Amazing work!</p>
        ${chosenText ? `<p class="tv-note">🎁 Reward: ${chosenText}</p>` : ''}
        <p class="sub small">Want more missions? Ask a grown-up to unlock them in the Parent corner.</p>
        <a class="parent-link" href="parent.html">Parent corner</a>
      </div>` : `
      <div class="celebrate">
        <div class="celebrate-emoji">🏆</div>
        <h1>Mission COMPLETE!</h1>
        <p class="sub">You studied a whole hour and earned <b>${earned} stars</b>! ⭐</p>
        <p class="sub">🔥 Streak: <b>${state.streak} day${state.streak === 1 ? '' : 's'}</b></p>
        ${chosenText ? `<p class="tv-note">🎁 Reward: ${chosenText}</p>` : ''}
        ${parentUnlocked() && !bonusDone() ? '<button class="big-btn orange" id="bonusGo">🎁 Bonus missions unlocked — go again?</button>' : '<p class="sub small">(This page is all done for today — see you tomorrow!)</p>'}
        <a class="parent-link" href="parent.html">Parent corner</a>
      </div>`;
    const bg = document.getElementById('bonusGo');
    if (bg) bg.onclick = startBonus;
  }

  function renderSkipped() {
    $('#app').innerHTML = `
      <div class="celebrate">
        <h1>Rest day 💤</h1>
        <p class="sub">Everyone needs a break sometimes. Your streak is safe: 🔥 ${state.streak}</p>
        <p class="sub small">Ask a grown-up to restart today in the Parent corner if you change your mind.</p>
        <a class="parent-link" href="parent.html">Parent corner</a>
      </div>`;
  }

  function skipDay() {
    if (!confirm('Take a break today? Your streak stays safe!')) return;
    progress = progress || { startedAt: new Date().toISOString(), blocksDone: [], answers: {}, reflection: {}, completed: false };
    progress.skipped = true;
    saveProgress();
    renderSkipped();
  }

  document.addEventListener('DOMContentLoaded', boot);
  return { boot };
})();
