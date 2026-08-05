# Chapter Walkthrough — Setup Guide (Trial Version)

A self-paced, AI-guided study tool: slides → optional AI explanation with a real-life example →
a quick check (MC or open-ended) on each slide → done. Results logged for you to review.

Works in Hong Kong because it calls **Google Gemini**, not Claude or ChatGPT (both currently
geofenced out of HK) — and it calls Gemini through a small Apps Script backend, not directly from
the browser (see "Architecture" below).

**Current content**: first 5 slides of FINA 4110 Lecture 3 (Interest Rate Futures) — a short,
easy trial run. No end-of-chapter test or section reflection blocks in this version — each
slide's own check-in is the only assessment, and the walkthrough simply ends after the last slide.

## What changed in this trial version
- **Structure simplified**: no reflection blocks, no end-of-chapter test. Just slide → check-in →
  next slide → … → done. Shorter and more predictable for students.
- **Open-ended questions now cap at 3 attempts, not 10** — students told us the old 10-attempt
  version felt frustrating. New behavior:
  - **Attempts 1-2**: simple correct / not-yet-correct. If not yet correct, the AI gives a hint —
    targeted at the specific gap if they were close, or a broader guiding question if they were
    far off.
  - **Attempt 3 (always the last)**: graded on a 4-level scale instead of pass/fail, and the AI
    reveals the correct answer either way, so nobody walks away still confused.
- **Two separate scores per open-ended answer**:
  - **Correctness score (0-5)**, shown to students: 5 = correct on attempt 1, 4 = attempt 2,
    3/2/1/0 = attempt 3's grade (fully correct / almost / not correct / irrelevant).
  - **AI-copy likelihood (0-5)**, instructor-only, never shown to students: a heuristic flag for
    whether an answer looks pasted from an AI chatbot rather than written by the student. See the
    warning below before you rely on this.
- **Voice-over tuned**: auto-picks a female-sounding voice where the student's device has one,
  speaks at 1.2x speed with a slightly brighter pitch.
- **Landing page rewritten**: explains the flow, states plainly that this doesn't count toward
  their grade, asks them to answer in their own words (with the AI-copy check disclosed upfront),
  mentions they can revisit earlier slides, and says to raise their hand if something's wrong.

## ⚠️ Important limitation: the AI-copy-likelihood score
This is a **heuristic flag worth a human look, not evidence of anything**. AI-generated-text
detection is unreliable industry-wide, and has a well-documented failure mode: formal, careful,
slightly-too-correct writing is a common tell for both genuine AI-generated text **and** careful
non-native-English writers — so a naive version of this can systematically flag your most
conscientious students rather than the ones actually copying. Never treat a high score as proof,
never show it to students, and always read the student's actual answer yourself (in the Sheet's
JSON columns) before drawing any conclusion from a flagged row.

## Architecture: why there's a backend, not just a browser call
Every AI call routes through your Apps Script Web App rather than calling Gemini directly from
the browser. Two reasons: the real Gemini API key stays server-side (Script Properties), never
visible to students in the page source; and because the request now always originates from
Google's own Apps Script servers, it avoids the "user location not supported" error some students
hit on certain Hong Kong ISPs when calling Gemini directly from their own browser/network.

One Apps Script deployment does two jobs: `action: "generate"` proxies an AI prompt and returns
the reply; `action: "log"` appends a student's results to the Sheet.

## How students identify themselves
No name or full student ID is collected. On the landing screen, students enter:
- **Class Code** — you post each student's individual code on Blackboard (gated by CUHK login).
  Keep your code↔name master list only on your own computer — never upload it anywhere.
- **Last 3 digits of their Student ID** — a light cross-check, not strictly validated by the app,
  but useful for you to eyeball in the Sheet (a code paired with digits that don't match your list
  is a sign of a typo worth following up on).

## Reviewing previous slides
Students can revisit any slide they've already completed — its content, image, and the AI
explanation they saw — via the "← Previous slide" link, or by clicking any completed slide in the
left-hand rail. This is **read-only**: no question can be re-answered, and the "Time on task"
timer keeps counting the whole time (it's just total elapsed time since they started).

## 1. Get a Gemini API key
Go to https://aistudio.google.com/apikey and create a key under its own project. **Don't paste it
into `index.html`** — it goes into Apps Script instead (step 2 below).

Enable billing on that project (Tier 1) before a real class run, and set a spending budget alert
in Google Cloud Console (Billing → Budgets & alerts) — this is your main line of defense against
unexpected usage, since the key is never exposed client-side in this architecture.

## 2. Set up the backend (Google Sheet + Apps Script)
1. Create a new Google Sheet (or reuse an existing one from an earlier version — see the note
   below if you do).
2. Extensions → Apps Script. Paste in the **full, current** contents of `apps-script.gs.txt`,
   replacing whatever was there before.
3. **Set your API key as a Script Property** (not in the code): gear icon (Project Settings) →
   Script Properties → Add script property → Property: `GEMINI_API_KEY`, Value: your key → Save.
4. Deploy → New deployment → type **Web app** → Execute as **Me** → Who has access **Anyone**.
5. Copy the deployment URL into `index.html`'s `CONFIG.BACKEND_ENDPOINT`.
6. Re-deploy (Deploy → Manage deployments → Edit → New version) any time you change the script or
   the Script Property.

**If you're reusing a Sheet from an earlier version of this app**: its "Results" tab already has
a header row from before, with a different set of columns. This version's header layout won't
overwrite an existing one automatically (it only writes headers to a blank sheet). Either clear
the "Results" tab's existing content so fresh headers get created on the next submission, or
manually adjust the header row to match `ensureHeader_()` in the new script — otherwise your
columns and data will be misaligned.

## 3. Set your instructor passcode and app token
```js
INSTRUCTOR_PASSCODE: "choose-something-only-you-know",
APP_TOKEN: "any-random-string-you-pick",
```
Match both in `apps-script.gs.txt` (`CHECK_PASSCODE` and `APP_TOKEN`). Neither is bulletproof
security (both are visible in your public `index.html` source) — your billing budget alert is the
real backstop against a determined bad actor; these just stop casual/accidental access.

## 4. Chapter content lives in `course-data.js`
`index.html` is the app shell and stays the same across lectures. `course-data.js` holds the
slides for the current lecture — real bullets and images extracted from your PPT, alternating MC
(odd slide numbers) and open-ended (even slide numbers) check-ins.

To build the next lecture (or restore the full deck), duplicate `course-data.js`, swap in new
slide content, and update the `<script src="course-data.js">` line in `index.html`. Each slide:
```js
{ id: 7, title: "Your slide title", image: "slide-7.jpg", bullets: ["point 1", "point 2"],
  mc: { q:"...", options:["A","B","C","D"], correct: 1 } }        // odd id → MC
{ id: 8, ..., openQ: "A guided open-ended question about this slide" }  // even id → open-ended
```
No `sectionEnd`/`reflectionQuestions` or `CHAPTER_TEST` needed in this trial version — the
walkthrough just ends after the last slide in the array.

**To get slide images for a new lecture**: export the PPT/PDF, then rasterize each page —
`pdftoppm -jpeg -r 110 -jpegopt quality=78 yourdeck.pdf slide` — and reference
`slide-N.jpg` in each slide object. Images sit flat, right alongside `index.html` — no subfolder
(this was a deliberate choice: GitHub's web upload doesn't reliably create folders via drag-and-drop,
so flat files avoid that headache entirely).

## 5. Host it
Static site (HTML + JS + images) — any static host works:
- **GitHub Pages** (free): push the folder to a repo, enable Pages in repo settings.
- **Firebase Hosting** (free tier): `firebase init hosting`, `firebase deploy`.
- CUHK IT may also be able to host it on a university web server if you'd rather keep it internal.

Share the resulting URL with your students. No account or login is required — just their Class
Code and last 3 ID digits on the landing screen.

## 6. Check the dashboard
Open the same URL, click "Instructor view" (bottom-right corner), enter your passcode. You'll see
each student's class code, ID digits, time on task, MC accuracy, open-ended score, and the
AI-copy-likelihood flag (⚠ badge highlights 3+/5 — worth a look, not a verdict). Open the Sheet
directly any time for full detail: every answer, every AI hint, and the score/flag each question
resolved at.

## Files
- `index.html` — the app shell: layout, logic, styling, student flow, instructor dashboard.
  Open directly in a browser to preview (needs `course-data.js` and the `slide-N.jpg` images
  alongside it).
- `course-data.js` — current lecture content: 5 slides for this trial.
- `slide-1.jpg` … `slide-9.jpg` — the slide images extracted from your PPT, sitting flat next to
  `index.html` (no subfolder — GitHub's web upload doesn't reliably create folders via
  drag-and-drop, so flat files sidestep that). Only slides 1-5 are actually used by this trial's
  `course-data.js` — 6-9 are included in case you extend the trial back to the full deck later.
- `apps-script.gs.txt` — paste into Google Apps Script (see step 2). Handles both the AI proxy and
  result logging.

**Keep `index.html`, `course-data.js`, and all the `slide-N.jpg` files together in the same
folder** when you host it — `index.html` loads them by relative path.
