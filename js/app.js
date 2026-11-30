/* Shared helpers for both pages. */
const App = (() => {
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function isoAdd(iso, days) {
    const d = new Date(iso + 'T12:00:00');
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayName(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' });
  }
  function prettyDate(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function daysUntil(iso) {
    const t = new Date(todayISO() + 'T12:00:00');
    const d = new Date(iso + 'T12:00:00');
    return Math.round((d - t) / 86400000);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  let voice = null;
  const VOICE_PREFS = ['Ava', 'Zoe', 'Aria', 'Nicky', 'Samantha', 'Reed', 'Google US English', 'Moira', 'Karen', 'Daniel'];
  let cachedVoices = [];
  function loadVoices() {
    try { cachedVoices = speechSynthesis.getVoices(); } catch (e) {}
  }
  try {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  } catch (e) {}
  function bestVoice() {
    const en = cachedVoices.filter(v => v.lang && v.lang.indexOf('en') === 0);
    for (const pref of VOICE_PREFS) {
      const hit = en.find(v => v.name.indexOf(pref) !== -1);
      if (hit) return hit;
    }
    return en[0] || null;
  }
  function speak(text) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = bestVoice();
      if (v) u.voice = v;
      u.rate = 0.88; u.pitch = 1.05;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  /* Narrate a lesson: each paragraph/bullet read separately with a pause,
     highlighting the line being read (karaoke style). */
  function clearHighlights() {
    document.querySelectorAll('.speaking').forEach(el => el.classList.remove('speaking'));
  }
  function narrate(segments, onDone) {
    try {
      speechSynthesis.cancel();
      clearHighlights();
      const v = bestVoice();
      let i = 0;
      function next() {
        if (i >= segments.length) { clearHighlights(); if (onDone) onDone(); return; }
        const seg = segments[i++];
        if (seg.el) seg.el.classList.add('speaking');
        const u = new SpeechSynthesisUtterance(seg.text);
        if (v) u.voice = v;
        u.rate = 0.82; u.pitch = 1.05;
        u.onend = () => { if (seg.el) seg.el.classList.remove('speaking'); setTimeout(next, 380); };
        u.onerror = () => { if (seg.el) seg.el.classList.remove('speaking'); setTimeout(next, 120); };
        speechSynthesis.speak(u);
      }
      next();
    } catch (e) {}
  }
  function readLesson(selector) {
    const root = document.querySelector(selector);
    if (!root) return;
    const segs = [];
    [...root.children].forEach(el => {
      if (el.tagName === 'UL' || el.tagName === 'OL') {
        [...el.children].forEach(li => segs.push({ text: li.innerText.trim(), el: li }));
      } else {
        const sentences = el.innerText.match(/[^.!?]+[.!?]+["']?/g) || [el.innerText];
        sentences.forEach(s => segs.push({ text: s.trim(), el }));
      }
    });
    narrate(segs);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  return { todayISO, isoAdd, dayName, prettyDate, daysUntil, shuffle, speak, narrate, readLesson, stop: () => { try { speechSynthesis.cancel(); clearHighlights(); } catch (e) {} }, esc };
})();
