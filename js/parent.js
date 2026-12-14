/* Parent portal: password gate → This Week | Daily Reports | Controls. */
const P = (() => {
  const PASSWORD = '2018';
  const $ = sel => document.querySelector(sel);
  let view = 'week';

  async function boot() {
    await Store.init();
    if (!Array.isArray(Store.get('rewards'))) Store.set('rewards', [
      { id: 'tv', name: 'TV time', icon: '📺', starCost: 0 },
      { id: 'dinner', name: 'Special dinner', icon: '🍽️', starCost: 0 },
      { id: 'restaurant', name: 'Restaurant dinner', icon: '🍴', starCost: 0, perfectOnly: true }
    ]);
    const rw = Store.get('rewards');
    if (!rw.some(r => r.id === 'dinner')) { rw.push({ id: 'dinner', name: 'Special dinner', icon: '🍽️', starCost: 0 }); Store.set('rewards', rw); }
    if (!rw.some(r => r.id === 'restaurant')) { rw.push({ id: 'restaurant', name: 'Restaurant dinner', icon: '🍴', starCost: 0, perfectOnly: true }); Store.set('rewards', rw); }
    if (!Store.get('settings')) Store.set('settings', { dailyMinutes: 60, noSchool: [] });
    if (sessionStorage.getItem('parentAuth') === '1') return renderPortal();
    renderGate();
  }

  function renderGate() {
    $('#app').innerHTML = `
      <div class="gate">
        <h1>🔐 Parent Corner</h1>
        <p class="sub">Enter the parent password.</p>
        <input id="pw" type="password" inputmode="numeric" autocomplete="off" placeholder="••••" />
        <button id="pwGo" class="btn">Unlock</button>
        <p id="pwErr" class="err"></p>
        <a href="index.html" class="sub">← Back to student page</a>
      </div>`;
    $('#pwGo').onclick = tryPw;
    $('#pw').addEventListener('keydown', e => { if (e.key === 'Enter') tryPw(); });
  }

  function tryPw() {
    if ($('#pw').value === PASSWORD) {
      sessionStorage.setItem('parentAuth', '1');
      renderPortal();
    } else {
      $('#pwErr').textContent = 'Wrong password — try again.';
      $('#pw').value = '';
    }
  }

  function renderPortal() {
    $('#app').innerHTML = `
      <header class="p-head">
        <h1>Parent Corner</h1>
        <nav>
          <button class="tab" data-v="week">This Week</button>
          <button class="tab" data-v="reports">Daily Reports</button>
          <button class="tab" data-v="controls">Controls</button>
        </nav>
        <div class="p-meta"><span id="storeMode"></span><a href="index.html">Student page →</a></div>
      </header>
      <main id="pmain"></main>`;
    document.querySelectorAll('.tab').forEach(t => t.onclick = () => { view = t.dataset.v; renderPortal(); });
    ({ week: renderWeek, reports: renderReports, controls: renderControls })[view]();
    $('#storeMode').textContent = Store.mode === 'firebase' ? '☁️ Synced (all devices)' : '💾 Local only — add Firebase config to sync to other devices';
  }

  /* ---------------- THIS WEEK ---------------- */
  function renderWeek() {
    const w = currentWeek();
    const exams = EXAMS.map(e => {
      const d = App.daysUntil(e.date);
      return `<div class="exam-card"><b>${e.icon} ${e.label}</b><span>${App.prettyDate(e.date)} — ${d < 0 ? 'done ✓' : d === 0 ? 'TODAY' : d + ' days away'}</span></div>`;
    }).join('');
    const days = Object.keys(w.days || {}).map(date => {
      const blocks = examRamp(w.days[date], date).map(b => blockPeek(b));
      const today = date === App.todayISO();
      return `<div class="day-col ${today ? 'today' : ''}">
        <h3>${App.dayName(date)} <small>${App.prettyDate(date)}</small></h3><ul>${blocks}</ul></div>`;
    }).join('');
    $('#pmain').innerHTML = `
      <section class="p-card"><h2>Exams</h2><div class="exams-row">${exams}</div></section>
      <section class="p-card"><h2>Week of ${App.prettyDate(w.start)}</h2><p class="sub">${w.summary || ''}</p>
      <div class="week-grid">${days}</div></section>`;
  }

  /* Expandable question preview for one block — click a topic to see every question + answer. */
  function blockPeek(b) {
    const c = CONTENT[b.content];
    if (!c) return `<li>?</li>`;
    const actLists = b.activities.map(aid => {
      const a = c.activities[aid];
      if (!a) return '';
      let items = '';
      if (a.type === 'quiz') items = a.questions.map(q =>
        `<div class="q-item">• ${App.esc(q.q)} <span class="q-ans">✓ ${App.esc(q.choices[q.answer])}</span></div>`).join('');
      else if (a.type === 'match') items = a.pairs.map(p =>
        `<div class="q-item">• ${App.esc(p[0])} <span class="q-ans">✓ ${App.esc(p[1])}</span></div>`).join('');
      else if (a.type === 'shade') items = a.questions.map(q =>
        `<div class="q-item">• Shade <b>${App.esc(q.label)}</b> <span class="q-ans">(${q.parts} parts)</span></div>`).join('');
      return `<div class="q-act"><b>${App.esc(a.title)}</b> <em>(${a.type})</em>${items}</div>`;
    }).join('');
    const learnLine = b.learn && c.learn[b.learn] ? `<div class="q-act"><b>📖 Lesson: ${App.esc(c.learn[b.learn].title)}</b></div>` : '';
    return `<li class="peek"><details>
      <summary><b>${c.icon} ${c.label}</b> — ${App.esc(b.why)} <em>(${b.minutes} min)</em></summary>
      <div class="q-list">${learnLine}${actLists}</div>
    </details></li>`;
  }

  /* ---------------- DAILY REPORTS ---------------- */
  function summarize(date, p) {
    const mins = p.elapsedMinutes || p.blocksDone.reduce((s, b) => s + (b.minutes || 0), 0);
    const right = p.blocksDone.reduce((s, b) => s + (b.right || 0), 0);
    const wrong = p.blocksDone.reduce((s, b) => s + (b.wrong || 0), 0);
    const total = right + wrong;
    const acc = total ? Math.round(100 * right / total) : null;
    const lines = [];
    const missions = (p.blocksCompleted || p.blocksDone.map(d => d.blockIndex)).filter((v, i, a) => a.indexOf(v) === i).length;
    if (p.completed) lines.push(`Finished all ${missions} missions in ${mins} min.`);
    else if (p.skipped) lines.push('Took a rest day (streak preserved).');
    else lines.push(`Partial session: ${mins} min, ${p.blocksDone.length} block(s) before stopping.`);
    if (acc !== null) lines.push(`Quiz accuracy ${acc}% (${right} right / ${wrong} wrong).`);
    const bySubject = {};
    p.blocksDone.forEach(b => {
      bySubject[b.content] = bySubject[b.content] || { r: 0, w: 0 };
      bySubject[b.content].r += b.right || 0; bySubject[b.content].w += b.wrong || 0;
    });
    const best = Object.entries(bySubject).sort((a, b) => (b[1].r / Math.max(1, b[1].r + b[1].w)) - (a[1].r / Math.max(1, a[1].r + a[1].w)))[0];
    const worst = Object.entries(bySubject).filter(([k, v]) => v.w > 0).sort((a, b) => (a[1].r / Math.max(1, a[1].r + a[1].w)) - (b[1].r / Math.max(1, b[1].r + b[1].w)))[0];
    if (best) lines.push(`Strongest: ${CONTENT[best[0]].label}.`);
    if (worst) lines.push(`Needs review: ${CONTENT[worst[0]].label} (added to her retry queue).`);
    if (p.reflection && (p.reflection.cool || p.reflection.tricky)) {
      lines.push(`She said she learned: "${p.reflection.cool || '—'}" and found tricky: "${p.reflection.tricky || '—'}".`);
    }
    const rewards = Store.get('rewards') || [];
    const state = Store.get('state') || {};
    const chosenId = ((state.rewardChoices || {})[date]);
    if (chosenId) {
      const ids = Array.isArray(chosenId) ? chosenId : (chosenId === 'both' ? ['tv', 'dinner'] : [chosenId]);
      const names = ids.map(id => (rewards.find(r => r.id === id) || { name: id }).name).join(' + ');
      const perfect = Array.isArray(chosenId) && chosenId.length >= 2;
      lines.push(`🎁 Reward earned: ${perfect ? '🌟 PERFECT DAY — ' : ''}${names}.`);
    } else if (p.completed) lines.push('🎁 She has not picked her reward yet (or quit before choosing).');
    return { mins, acc, lines };
  }

  function renderReports() {
    const all = [];
    for (let i = 0; i < 60; i++) {
      const d = App.isoAdd(App.todayISO(), -i);
      const p = Store.get('progress/' + d);
      if (p) all.push({ date: d, p });
    }
    const retry = Object.values((Store.get('state') || {}).retryQueue || {});
    const retryTopics = [...new Set(retry.map(r => CONTENT[r.subject] ? CONTENT[r.subject].label : r.subject))];

    // 7-day trend
    const trend = all.slice(0, 7).reverse().map(x => {
      const s = summarize(x.date, x.p);
      return `<div class="trend-day"><small>${App.prettyDate(x.date).split(',')[0]}</small><div class="trend-bar" style="height:${Math.min(60, s.mins / 2)}px" title="${s.mins} min"></div><small>${s.mins}m</small></div>`;
    }).join('');

    $('#pmain').innerHTML = `
      <section class="p-card"><h2>Last 7 days (minutes)</h2>
        <div class="trend">${trend || '<p class="sub">No sessions yet.</p>'}</div></section>
      <section class="p-card"><h2>Retry queue (missed questions coming back)</h2>
        <p class="sub">${retry.length ? retryTopics.join(', ') + ` — ${retry.length} question(s)` : 'Empty — nothing she missed is waiting for review.'}</p></section>
      <section class="p-card"><h2>Daily reports</h2>
        ${all.length ? all.map(({ date, p }) => {
          const s = summarize(date, p);
          const bySubj = {};
          p.blocksDone.forEach(b => {
            bySubj[b.content] = bySubj[b.content] || { r: 0, w: 0, rounds: 0 };
            bySubj[b.content].r += b.right || 0; bySubj[b.content].w += b.wrong || 0; bySubj[b.content].rounds++;
          });
          const subj = Object.entries(bySubj).sort((a, b) => (b[1].r + b[1].w) - (a[1].r + a[1].w)).map(([k, v]) => {
            const t = v.r + v.w;
            const pct = t ? Math.round(100 * v.r / t) : null;
            return `<li>${CONTENT[k] ? CONTENT[k].icon + ' ' + CONTENT[k].label : k}: <b>${v.r}✓ ${v.w}✗</b>${pct !== null ? ` (${pct}%)` : ''} — ${v.rounds} round${v.rounds > 1 ? 's' : ''}</li>`;
          }).join('');
          const bonus = Store.get('progress-bonus/' + date);
          const bonusHtml = bonus && bonus.blocksDone && bonus.blocksDone.length
            ? `<p class="sub">🎁 Bonus missions: ${bonus.completed ? 'completed' : 'partial'} — ${bonus.blocksDone.reduce((x, b) => x + (b.right || 0), 0)}✓ ${bonus.blocksDone.reduce((x, b) => x + (b.wrong || 0), 0)}✗ (${bonus.blocksDone.map(b => CONTENT[b.content].label).join(', ')})</p>`
            : '';
          return `<details class="report"><summary>${App.prettyDate(date)} — ${p.completed ? '✅ completed' : p.skipped ? '💤 rest day' : '⏸ partial'} (${s.mins} min)</summary>
            <div class="report-body">
              <p class="what-learnt"><b>What she learnt:</b> ${s.lines.join(' ')}</p>
              <ul>${subj}</ul>
              ${bonusHtml}
            </div></details>`;
        }).join('') : '<p class="sub">No sessions logged yet.</p>'}
      </section>`;
  }

  /* ---------------- CONTROLS ---------------- */
  function renderControls() {
    const state = Store.get('state') || {};
    const settings = Store.get('settings') || {};
    const rewards = Store.get('rewards') || [];
    const unlocked = state.parentUnlockDate === App.todayISO();
    const todayProgress = Store.get('progress/' + App.todayISO());
    const chosenId = ((state.rewardChoices || {})[App.todayISO()]);
    const rewardStatus = chosenId
      ? (Array.isArray(chosenId) ? chosenId.map(id => (rewards.find(r => r.id === id) || { name: id }).name).join(' + ') + (chosenId.length >= 2 ? ' 🌟' : '')
        : (rewards.find(r => r.id === chosenId) || { name: chosenId }).name)
      : todayProgress && todayProgress.completed ? 'not picked yet'
      : '— (she picks after finishing the hour)';
    $('#pmain').innerHTML = `
      <section class="p-card"><h2>Today at a glance</h2>
        <p class="sub">Status: ${todayProgress ? (todayProgress.completed ? '✅ finished the hour' : todayProgress.skipped ? '💤 rest day' : '⏸ in progress') : 'not started'} ·
          Minutes: <b>${todayProgress ? (todayProgress.elapsedMinutes || 0) : 0}</b> ·
          Reward: <b>${rewardStatus}</b></p>
        <p class="sub">${unlocked ? '🎁 Bonus missions (from tomorrow’s plan) are available to her.' : 'Unlocking lets her do bonus missions from tomorrow’s plan.'}</p>
      </section>
      <section class="p-card"><h2>Student page lock</h2>
        <p class="sub">${unlocked ? 'The student page is UNLOCKED for today (bonus missions available).' : 'Locked (normal after she finishes her hour).'}</p>
        <button id="unlockBtn" class="btn">${unlocked ? 'Re-lock' : 'Unlock for today'}</button>
      </section>
      <section class="p-card"><h2>Settings</h2>
        <label>Daily minutes: <input id="dailyMin" type="number" min="15" max="120" value="${settings.dailyMinutes || 60}" /></label>
        <h3>No-school days</h3>
        <div id="noSchool">${(settings.noSchool || []).map(d => `<span class="chip">${App.prettyDate(d)} <button data-d="${d}" class="chip-x">×</button></span>`).join('') || '<span class="sub">none marked</span>'}</div>
        <input id="nsDate" type="date" /><button id="nsAdd" class="btn">Add</button>
      </section>
      <section class="p-card"><h2>Rewards</h2>
        <p class="sub">After finishing the hour she picks ONE reward (📺 TV time or 🍽️ Special dinner). Perfect day (all answers right on the first try) = Restaurant dinner 🍴 unlocks as a bonus, on top of her pick. TV time unlocks the next day; dinners are yours to serve.</p>
        <div id="rewardList">${rewards.map(r => `<div class="reward-row"><span>${r.icon} ${r.name}</span>${(r.id !== 'tv' && r.id !== 'dinner' && r.id !== 'restaurant') ? `<button data-id="${r.id}" class="chip-x reward-x">×</button>` : ''}</div>`).join('')}</div>
        <input id="rwName" placeholder="Reward name (e.g. Ice cream)" />
        <input id="rwIcon" placeholder="Emoji" maxlength="4" />
        <input id="rwCost" type="number" placeholder="Star cost" min="0" />
        <button id="rwAdd" class="btn">Add reward</button>
      </section>
      <section class="p-card"><h2>Reset day</h2>
        <button id="resetBtn" class="btn danger">Reset today’s session</button>
        <p class="sub">Use if she wants to redo today (e.g. after an accidental skip).</p>
      </section>`;

    $('#unlockBtn').onclick = () => {
      const st = Store.get('state') || {};
      if (st.parentUnlockDate === App.todayISO()) { st.parentUnlockDate = null; }
      else { st.parentUnlockDate = App.todayISO(); }
      Store.set('state', st);
      renderControls();
    };
    $('#dailyMin').onchange = e => { const s = Store.get('settings') || {}; s.dailyMinutes = Number(e.target.value) || 60; Store.set('settings', s); };
    $('#nsAdd').onclick = () => {
      const v = $('#nsDate').value; if (!v) return;
      const s = Store.get('settings') || {}; s.noSchool = s.noSchool || [];
      if (!s.noSchool.includes(v)) s.noSchool.push(v);
      Store.set('settings', s); renderControls();
    };
    document.querySelectorAll('.chip-x[data-d]').forEach(b => b.onclick = () => {
      const s = Store.get('settings') || {};
      s.noSchool = (s.noSchool || []).filter(d => d !== b.dataset.d);
      Store.set('settings', s); renderControls();
    });
    $('#rwAdd').onclick = () => {
      const name = $('#rwName').value.trim(); if (!name) return;
      const r = Store.get('rewards') || [];
      r.push({ id: 'rw' + Date.now(), name, icon: $('#rwIcon').value || '🎁', starCost: Number($('#rwCost').value) || 5 });
      Store.set('rewards', r); renderControls();
    };
    document.querySelectorAll('.reward-x').forEach(b => b.onclick = () => {
      Store.set('rewards', (Store.get('rewards') || []).filter(r => r.id !== b.dataset.id));
      renderControls();
    });
    $('#resetBtn').onclick = () => {
      if (!confirm('Reset today’s session? Stars already earned stay earned.')) return;
      Store.set('progress/' + App.todayISO(), null);
      alert('Today has been reset. She can start fresh.');
    };
  }

  document.addEventListener('DOMContentLoaded', boot);
  return { boot };
})();
