# My Study Missions 🚀

A study app for a 3rd grader: 1 hour of short, fun study missions every day,
with a parent portal for reports and controls.

- **Student page** (`index.html`) — daily missions, timers, quizzes, rewards.
- **Parent Corner** (`parent.html`) — password `2018`. Weekly curriculum summary,
  daily "what she learnt" reports, unlock control, reward shelf, settings.

## Run it on this Mac (today)

```
cd ~/Shreya_App
python3 -m http.server 8000
```

Open http://localhost:8000. On the same wifi, other devices can use
`http://<your-mac-ip>:8000` while the Mac is on.

## Go live on other devices (one-time, ~10 minutes, free)

1. Go to https://console.firebase.google.com and click **Add project** (any name, e.g. "study-missions"). Decline Google Analytics.
2. In the project: **Build → Realtime Database → Create database** → pick the US / any region → start in **test mode**.
3. **Build → Hosting → Get started** (skip the CLI step for now).
4. Click the **⚙️ Project settings → Your apps → web (</>)** → register an app → copy the `firebaseConfig` object.
5. Open `data/firebase-config.js` and paste it, e.g.:
   ```js
   const FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", databaseURL: "...", projectId: "...", ... };
   ```
6. To deploy hosting, from this folder:
   ```
   npm install -g firebase-tools
   firebase login
   firebase init hosting   # choose your project, public directory: . (this folder), no single-page rewrite
   firebase deploy
   ```
   You get a URL like `https://<project>.web.app` that works on any device.

Until step 5, the app works but saves to each browser separately ("💾 Local only"
in the Parent Corner). After it, all devices share the same data.

## Weekly curriculum refresh (~2 minutes)

The class material lives in the teacher's "Peek at our Week" Google Slides.
Once a week (the newsletter updates weekly):

1. Open Claude Code in this folder.
2. Say: **"refresh the curriculum"** and paste the new newsletter link (or just
   say "refresh" — the link is usually the same).
3. Claude reads the newsletter, updates `js/curriculum.js` (new topics, exam
   dates) and adds any new content to `js/content.js`, then you redeploy:
   ```
   firebase deploy
   ```

Exam countdowns and practice-test ramping adjust automatically from `EXAMS`.

## How the day works (student page)

- 4 missions of 15 min = 1 hour. She picks the **order**; content is set weekly.
- Each mission: a short **lesson** (with 🔊 read-aloud), then a **quiz or match game**.
- 2-minute **brain breaks** between missions.
- Missed questions return later as 🎯 **catch-up questions**.
- Finishing the hour = celebration, stars, streak, and **TV time unlocked for
  tomorrow** (real-world reward — the parent adds more in the portal).
- After the hour the page locks until a parent unlocks it.
- "Rough day" button takes a rest day without breaking the streak.

## Parent controls

- **Unlock today** (lets her back in after completion), **re-lock**.
- **Reset today's session** (e.g. after an accidental skip).
- Edit the **rewards shelf** (TV time is automatic; add more with star costs).
- Mark **no-school days**; adjust daily minutes.

## Notes

- Lesson narration is **pre-recorded** (`audio/*.m4a`, macOS `say` with Samantha) and
  plays instantly; devices fall back to live browser TTS with karaoke highlighting
  if a file is missing. Regenerate audio after editing lessons:
  ```
  python3 tools/... # see below
  node -e "..."      # rebuild tools/audio-manifest.json from js/content.js
  say -v Samantha -r 175 -f /tmp/tts.txt -o /tmp/x.aiff && afconvert /tmp/x.aiff audio/<id>.m4a -f m4af -d aac -b 64000
  ```
- Parent password check is client-side (fine for a 3rd grader). When you later
  move to a small server (option 1), the password can be enforced server-side.
- Timers scale 50× faster with `?debug=1` in the URL — handy for testing the
  full flow in under a minute.
- Bump `?v=N` in index.html/parent.html when assets change so devices pick up
  new files instead of stale cached ones.
