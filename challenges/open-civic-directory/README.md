# Open Civic Directory

A standalone learning sandbox for discovering fictional libraries, study spaces, and recycling centres in South Africa. This is **not a live directory**, is not connected to DevOrbit or any client system, and must not be used to find real services. All locations, descriptions and accessibility attributes are invented.

The starter app serves a directory page and a read-only JSON API. It works offline after you have a copy and Node.js 20+ installed (Node's standard library only, no npm install, credentials, database, network API or paid tools).

## Start here

1. Copy this directory from the repository (or download the repository ZIP from GitHub, then extract it).
2. Open a terminal in `challenges/open-civic-directory`.
3. Run `node server.mjs`. Open http://127.0.0.1:4173 in your browser. Stop with Ctrl+C. Set the optional environment variable PORT if the port is in use. This binds only to the local machine.
4. In a separate terminal, run `node --test` to check the starter. All baseline tests should pass.
5. Choose **one** track below. Allow approximately 90 minutes for the task, including a short explanation. If installation/access is a barrier or you need an accommodation, request an alternative from your reviewer. No particular editor or framework is required; the supplied baseline is plain JavaScript.

| Track | Challenge |
| --- | --- |
| Frontend | [Accessible directory filters](tracks/frontend.md) |
| Backend | [Search API with validation and pagination](tracks/backend.md) |
| Full-stack | [Resource details and navigation](tracks/full-stack.md) |
| AI/ML | [Local classification and evaluation](tracks/ai-ml.md) |
| DevOps | [Reproducible local checks and smoke tests](tracks/devops.md) |

## Submission and assessment

This learning exercise is optional. It is not a paid client assignment or an employment guarantee. Work stays in your own copy; no applicant must publish their work, open a PR to DevOrbit or contribute to a commercial product. If this is used as a recruitment exercise, submit **one** track by privately sharing a repository with your invited reviewer or a source archive through the agreed channel. A private copy is fine; do not add passwords, secrets, CVs or personal data. You retain ownership of your original contributions; the starter files are MIT-licensed (see LICENSE). Review access does not grant permission to publish, commercialise, or incorporate your work. Separate paid assignments require scope and compensation agreement.

Include a brief README or `SUBMISSION.md` describing what you changed, how to run it, what tests you ran and tradeoffs or unfinished work. Mention any tools or assistance you used and be ready to explain your code. Stop at the timebox rather than polishing indefinitely. No bonus for doing multiple tracks or purchasing tools.

### Same rubric for every track

| Criterion | Weight |
| --- | ---: |
| Works as requested, including relevant boundary cases | 40 |
| Readability, maintainability and useful verification | 25 |
| Reasoning and explanation of tradeoffs | 20 |
| Usability or operational clarity, documentation and safety | 15 |

Review all submissions against the published acceptance criteria, not against experience level or public GitHub activity. Give credit for honest partial work and explain feedback. No hidden requirements, live deployment, merged PR, paid account or extra unpaid feature is expected.

## Starter API

- `GET /api/resources` returns `{"resources":[...]}`.
- `GET /health` returns `{"status":"ok"}` (process check only).
- The page reads the resource collection from the local API.
- `fixtures/resources.json` is entirely fictional.
- `fixtures/examples.json` has separate small labelled training/evaluation texts for the ML track.

No real people, precise addresses, contact details, geolocation or live service data are collected. No external APIs are contacted. Changes are deliberately scoped to the individual track. 
