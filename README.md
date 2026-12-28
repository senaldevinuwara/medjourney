# UCAT Journey · 2029
A local-first, responsive study dashboard for your independent UCAT preparation. It runs directly in a browser using plain HTML, CSS and JavaScript. There are no build dependencies, subscriptions, analytics trackers, or external libraries.

## Publish on GitHub Pages
1. Extract the ZIP. Create a new GitHub repository, e.g. `ucat-journey`.
2. Upload the contents of the extracted folder (not the ZIP). Make sure `index.html` is at the repository root.
3. Under **Settings → Pages**, select **Deploy from a branch**, then `main` and `/ (root)`. Save.
4. GitHub will show the live URL after deployment. Open it on desktop, iPad or phone. You can add the URL to your home screen.
5. Do not upload your personal JSON backups, credentials, or provider question content to a public repository.

To preview locally, simply open `index.html`, or run `python3 -m http.server 8000` from the extracted directory and visit `http://localhost:8000`. No build step.

## What is included
- Overview: question target, weekly progress, practice activity, question accuracy, hours, mock scores, error count.
- Roadmap: editable milestone additions and checklists for Medify in 2027, MedEntry in 2028–29.
- Practice log: individual and batch entries, sources, difficulty, confidence, raw marks, repeat attempts, strategy versions, CSV.
- Analytics: filters by source, section and period, subtype performance, average, median and 90th percentile (individual timing sample only), error distribution.
- Timed and untimed practice: optional generated fill for supported types, question navigation, flags, countdown, automatic submission, answer rationales, partial credit for five-statement DM sets, automatic logs, retries.
- Skill trainers: 12 generated mathematical and logical drill types (not official questions).
- Question bank: original starter questions, your own MCQ builder, JSON import, custom bank export.
- Strategy lab: hypotheses, method notes, limitations, versioning, status and linked attempts.
- Strategy comparison: first-attempt results, marks/minute, accuracy/speed plot, median and slow-tail time.
- Error review: categories, correction, due dates, retry and seven-day follow-up.
- Mock score log: reported cognitive scores, SJT bands and recent score floor.
- Journal: study reflections and experiments.
- Settings: goals, JSON backups, optional Supabase sync, dark mode.

## Important storage and cross-device notes
Data is saved in IndexedDB for the current browser origin (localStorage fallback if IndexedDB is unavailable). GitHub Pages hosts the app, **not your personal data**. A different device/browser has a separate workspace until you transfer or sync it. Browser storage can be cleared by a browser or OS; export regular backups. The initial dashboard is empty on purpose.

### Option A: no cloud account
Use Settings → Export complete JSON backup. Move the file privately to your other device, then Import / restore backup. Restoring replaces rather than merges data; export the other device first if needed. The CSV is useful for spreadsheets, but only the JSON backup preserves the entire workspace. The practical storage capacity depends on your browser. IndexedDB is intended to handle substantially more individual records than localStorage; batches consume less space than individual records.

### Option B: optional authenticated Supabase sync
This requires your own project and configuration. It does not run automatically and no live Supabase project was used to test this package.
1. Create a Supabase project. In the SQL editor, run the included `supabase.sql` once.
2. Create a personal email/password user under Authentication → Users. Restrict signups if you want the workspace to remain personal.
3. Copy your project URL and **publishable key or legacy anon key** (never service-role or secret key).
4. In Settings of the dashboard, enter URL, public key, email and password, then sign in. Passwords are not saved by the app. The temporary auth token is stored in sessionStorage; sign in again when it expires.
5. Use Upload local workspace on one device and Download cloud workspace on the other. The row-level security rules restrict access to your own user ID.
6. This is a manual snapshot sync, not a live multi-device merge. Make a JSON backup first and avoid editing independent copies simultaneously. Confirmations show when a cloud snapshot will be overwritten.
7. To change project or user, sign out before entering the new details.

## Adding questions
Use the question editor or import `example-questions.json`. The JSON is an array of question objects, or an object with a `questions` array. Answer indexes start at **0**, whereas the visual editor uses option numbers starting at 1. A question may have a `parts` array instead of `options`/ `answer` (see sample). Use a new unique ID for each question. Duplicate IDs are skipped. Multipart items can be revised by deleting the old item then importing the revised JSON. Do not import or redistribute copyrighted provider questions without permission; log source, question reference, performance and your own notes instead.

## Testing and methodological limitations
- Included practice questions are original foundational examples and generated arithmetic drills, not official UCAT material or a comprehensive UCAT simulator. SJT answers are illustrative only.
- The 2029 format may change. The current raw-mark practice rules and reported scaled score fields follow the present format; revise the code if the Consortium changes it.
- For strategy comparison, assign one strategy version to your attempt, choose comparable unseen questions, and avoid comparing dissimilar sources/difficulty levels. The tool cannot prove a strategy is superior.
- Batch entry has mean timing only. Log one question per entry when you need median or 90th percentile.
- This is a static dashboard, without a server or account system unless you configure optional Supabase sync. The supplied SQL sets ownership policies but is not a substitute for testing your own project's permissions.
- JavaScript syntax and logic smoke tests are included. Run `node tests.js` if Node.js is installed.
