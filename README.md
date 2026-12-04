# Referee Exam Revision

A mobile-first, static revision website for football refereeing study.

## Important qualification note

This app is an independent revision aid, not an official Scottish FA or Qualifications Scotland product. The Qualifications Scotland PDA in Scottish Football Association: Refereeing (GA51 47, SCQF level 7) covers:
- Knowledge and understanding of the Laws of the Game
- Formal controls
- Misconduct
- Match reports
- Referee fitness standards
- Applying knowledge when refereeing a match

The official qualification page says ongoing course assessment applies and each unit specification gives the detailed evidence requirements and assessment approaches. This app therefore does **not** claim to reproduce the official exam or guarantee a pass mark. Confirm your own assessment format and required Law edition with your tutor/centre.

## Run it

Open `index.html` in a browser, or publish the repository with GitHub Pages.

## Publish using GitHub Pages (phone-friendly steps)

1. Sign in to GitHub and create a new public repository named `referee-exam-revision`.
2. Upload all files from this folder (`index.html`, `styles.css`, `app.js`, `questions.js`, `manifest.json`, and `README.md`) to the repository root.
3. Open the repository **Settings**.
4. Select **Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then Save.
7. Wait for GitHub Pages to publish. Open the URL shown in Settings → Pages on your phone.

## Features

- Mobile-first dashboard
- 17 Law topic index
- 10-question quick practice sessions
- 20-question mock exams
- Instant feedback and explanations
- Mistake review
- Local progress and best mock score using browser localStorage
- Light/dark theme
- Official reference links

## Editing the question bank

Edit `questions.js`. Each question has:
- `id`: unique number
- `topic`: topic label
- `question`: question text
- `options`: four answer choices
- `answer`: zero-based correct answer index (0 = A)
- `explanation`: short learning explanation

Questions are original practice questions, not official assessment items. Check all answers against the edition of the Laws used by your course before relying on them.

## Sources

- Qualifications Scotland, PDA in Scottish Football Association: Refereeing: https://www.sqa.org.uk/sqa/94817.html
- IFAB Laws of the Game documents: https://www.theifab.com/laws-of-the-game-documents/
- Scottish FA referee courses: https://www.scottishfa.co.uk/en/referees/referee-education/referee-courses
