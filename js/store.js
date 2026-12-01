/*
 * Store — data layer for the Shreya Study App.
 *
 * Uses localStorage as the source of truth. If data/firebase-config.js is
 * filled in with a Firebase web config, it syncs the whole tree to Firebase
 * Realtime Database so multiple devices share state (free Spark tier).
 *
 * Interface: Store.get(path) / Store.set(path, value) / Store.update(path, obj)
 * Paths look like "progress/2026-11-30" or "state/stars".
 */
const Store = (() => {
  const LS_KEY = 'shreya-app-data';
  let cache = {};
  let fb = null;
  let mode = 'local';

  function loadLocal() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveLocal() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(cache)); } catch (e) {}
  }
  function loadScript(src) {
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  async function init() {
    cache = loadLocal();
    if (typeof FIREBASE_CONFIG !== 'undefined' && FIREBASE_CONFIG && FIREBASE_CONFIG.apiKey) {
      try {
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js');
        firebase.initializeApp(FIREBASE_CONFIG);
        fb = firebase.database();
        const snap = await fb.ref('shreya').get();
        const remote = snap.val();
        if (remote) { cache = remote; saveLocal(); }
        else { fb.ref('shreya').set(cache); }
        fb.ref('shreya').on('value', s => {
          const v = s.val();
          if (v) { cache = v; saveLocal(); }
        });
        mode = 'firebase';
      } catch (e) {
        console.warn('Firebase unavailable — staying in local mode.', e);
        fb = null; mode = 'local';
      }
    }
    return mode;
  }

  function node(path, create) {
    const parts = path.split('/').filter(Boolean);
    let cur = cache;
    for (let i = 0; i < parts.length; i++) {
      const last = i === parts.length - 1;
      if (!(parts[i] in cur) || cur[parts[i]] === null || typeof cur[parts[i]] !== 'object') {
        if (last) return { parent: cur, key: parts[i] };
        if (create) cur[parts[i]] = {};
        else return null;
      }
      if (last) return { parent: cur, key: parts[i] };
      cur = cur[parts[i]];
    }
    return null;
  }

  function get(path) {
    const n = node(path);
    return n && n.parent ? n.parent[n.key] : undefined;
  }

  function set(path, value) {
    const n = node(path, true);
    if (!n) return;
    if (value === undefined) delete n.parent[n.key];
    else n.parent[n.key] = value;
    saveLocal();
    // Write only the changed path — a whole-tree set lets two open pages
    // clobber each other's fresh data with stale copies.
    if (fb) fb.ref('shreya/' + path).set(value === undefined ? null : value).catch(() => {});
  }

  function update(path, obj) {
    const cur = get(path);
    set(path, Object.assign({}, (typeof cur === 'object' && cur) || {}, obj));
  }

  return { init, get, set, update, get mode() { return mode; } };
})();
