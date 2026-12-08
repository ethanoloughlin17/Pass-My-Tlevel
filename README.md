# Passing My T Level

A responsive, static-first revision platform for the **City & Guilds T Level Technical Qualification in Design and Development for Engineering and Manufacturing (8714)**, with a Mechanical Engineering focus.

## Deploy to Cloudflare Pages

This is a static site: no build command, framework installation or server is required.

1. Download and extract `passing-my-t-level-cloudflare.zip` on your phone or computer.
2. Sign in to Cloudflare and open **Workers & Pages**.
3. Choose **Create application** → **Pages** → **Upload assets** (the labels may vary slightly).
4. Name the project `passing-my-t-level`.
5. Upload the extracted project folder or a ZIP containing the files at its root. `index.html` must be at the top level, not inside an extra nested folder.
6. Select **Deploy site**.
7. Open the generated `*.pages.dev` address and test the dashboard.

On a phone, the easiest route is to download the ZIP, extract it in your Files app, then select the extracted folder in Cloudflare's upload flow. If your browser cannot select a folder, use Cloudflare's ZIP upload option where available, or upload from a desktop browser.

## Included features

- Responsive dashboard and five main learning sections.
- 17 study strands and four difficulty sectors.
- 20-question practice sessions with one question shown at a time, previous/next navigation, answer changes, submission, results and review.
- Interactive flashcards, missed-card deck and engineering formula reference.
- Exam-style written response guidance, explicitly labelled automated and non-official.
- Timed practice formats, countdown, answer autosave, flagging and automatic submission.
- Separate question-bank, flashcard and timed-practice progress records.
- Browser-local progress storage and JSON export.
- PWA manifest and a small offline cache for the static app shell.
- Cloudflare Pages headers and SPA fallback routing.

## Qualification accuracy and content provenance

The current official City & Guilds specification found for this build is **Version 1.5**, first teaching September 2025. The qualification structure is the Engineering common core (component 300) plus an occupational specialism. The Mechanical Engineering occupational specialism is component 321 and is assessed through a practical assignment. The 17 topics supplied in the brief are retained as study strands; they are not described as 17 official components.

Official references:
- Specification: https://www.cityandguilds.com/-/media/productdocuments/engineering/mechanical/8714/centre_documents/dd-t-level-technical-qualification-specification-v15-pdf.pdf
- Qualification page and assessment resources: https://www.cityandguilds.com/qualifications-and-apprenticeships/engineering/mechanical/8714-t-level-technical-qualification-in-design-and-development-for-engineering-and-manufacturing
- T Level resource hub: https://www.cityandguilds.com/tlevels/resources

**Question bank status:** the exact 500,000-slot allocation is modelled in `question-bank-manifest.json`: 68 sections, 25,000 planned batches of 20; 44 sections allocate 7,360 slots and 24 allocate 7,340. The ZIP does **not** contain 500,000 individually authored or quality-checked questions. It contains a small starter bank and a transparent manifest for future authoring/import. Generated practice questions are labelled generated and are not claimed to be official, verified or examiner-approved. The manifest's `populatedVerifiedQuestions` values are zero because the manifest records target capacity, not a fabricated content count.

**Learning strands:** the 17 requested strands are initial study groupings, not official component names. The Mechanical Engineering occupational specialism should be taught and assessed using the current specification and centre-provided assessment materials. The platform includes an introductory specialism focus, but it is not a substitute for supervised practical training or official assessment packs.

**Progress storage:** progress is stored in the browser on the current device. It does not synchronise across devices or create student accounts. Browser data can be cleared; use Export my progress for a backup.

**Timed practice:** 20/20-minute and 40/45-minute formats are practice options only, not representations of official assessment durations.

**Written marking:** automated feedback is revision guidance only, not official examiner marking.

## Project files

- `index.html` — app entry point
- `styles.css` — responsive design system
- `data.js` — starter questions, flashcards, formulas and study strands
- `app.js` — navigation, practice, revision, timed practice and local progress
- `bank.js` — question-bank manifest loader and content validation helper
- `question-bank-manifest.json` — exact target allocation across 68 sections
- `service-worker.js`, `manifest.webmanifest`, SVG icons — installability and static offline cache
- `_headers`, `_redirects` — Cloudflare Pages configuration

## Content development next steps

1. Author and subject-review unique questions for every strand and difficulty.
2. Record provenance, source criterion, correct answer, explanation and reviewer status for each question.
3. Expand flashcards and original technical illustrations with clear source/licensing records.
4. Add a server-side database and authenticated student accounts only when cloud synchronisation is required.
