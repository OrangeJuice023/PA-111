# PA 111 Finals Materials Index

**Source folder (backup, untouched):** `D:\Downloads\02 FINALS-20261210T003313Z-1-001\02 FINALS\`
**Local compartment:** `source-materials/finals/`
**Indexed:** December 2026

## Format notes

- The 12 slide-deck files are **image-only PDFs** (photos of a study board with
  printed slide thumbnails pinned to it). `pypdf` extracts **zero text characters**
  from every one of them.
- Each slide PDF opens with a **blank cover page**; the content photos start on page 2.
- Total size is **~617 MB** across 31 pages. File `1 Organizational Metaphors`
  (151 MB) exceeds GitHub's 100 MB per-file limit, so the slide PDFs are kept
  **local-only** (see `.gitignore`) until a hosting decision is made.
- Original filenames are preserved verbatim, including the `Leadrership` typo in
  file 12. Do not rename without asking the owner.

## Text-based sources (committed to git)

| File | Size | Content |
| --- | --- | --- |
| `PA 111 finals_raw notes.pdf` | 597 KB | 65-page text-based transcription of the slide decks, all 12 topics. Extracted to `docs/finals/FINALS_RAW_EXTRACT.txt` (raw, one-word-per-line) and `docs/finals/FINALS_RAW_REFLOW.txt` (reflowed for reading). Grounds the finals essay bank in `src/data/finalsQuestions.ts`. |
| `AI_read this_list of topics for Guidance.txt` | 306 B | Authoritative 12-topic finals coverage list. |

### Raw-notes page map

| PDF pages | Topic |
| --- | --- |
| 1–20 | 1. Organizational Metaphors |
| 21–24 | 2. Group Theory |
| 25–27 | 3. Features of a Successful Group |
| 28–31 | 4. Defining Organizational Culture |
| 32–35 | 5. Nature and Purpose of Planning |
| 36–42 | 6. Decision Making |
| 43–46 | 7. Policy, Program, Project Implementation |
| 47–48 | 8. Implementation as Enforcement |
| 49–54 | 9. Monitoring |
| 55–60 | 10. Evaluation |
| 61–63 | 11. Change |
| 64–65 | 12. Leadership |

## Topic inventory

| # | Filename | Pages | Size | Syllabus mapping |
| --- | --- | --- | --- | --- |
| 1 | `[PA 111] 1 Organizational Metaphors.pdf` | 5 | 151 MB | Division III — Metaphors of Organization |
| 2 | `[PA 111] 2 Group Theory.pdf` | 3 | 50.5 MB | NEW — Groups (finals-only topic) |
| 3 | `[PA 111] 3 Features Of A Successful Group.pdf` | 2 | 11.5 MB | NEW — Groups (finals-only topic) |
| 4 | `[PA 111] 4 Defining Organizational Culture.pdf` | 3 | 45.6 MB | II-C / Schein-adjacent — Organizational culture |
| 5 | `[PA 111] 5 The Nature - Purpose of Planning.pdf` | 2 | 55.5 MB | Division IV — Planning (PIME) |
| 6 | `[PA 111] 6 Decision Making.pdf` | 3 | 80.3 MB | NEW — Decision making (rational model, risk, decision trees, preference theory) |
| 7 | `[PA 111] 7 Policy, Program, - Project Implementation.pdf` | 3 | 39.2 MB | Division IV — Implementation (PIME) |
| 8 | `[PA 111] 8 Implementation As Enforcement.pdf` | 2 | 28.9 MB | Division IV — Implementation (PIME) |
| 9 | `[PA 111] 9 Monitoring.pdf` | 2 | 40.3 MB | Division IV — Monitoring (PIME) |
| 10 | `[PA 111] 10 Evaluation.pdf` | 2 | 72.5 MB | Division IV — Evaluation (PIME) |
| 11 | `[PA 111] 11 Change.pdf` | 2 | 28.3 MB | NEW — Organizational change |
| 12 | `[PA 111] 12 Leadrership.pdf` | 2 | 12.9 MB | NEW — Leadership (filename typo preserved) |

## Overlap flags (needs owner review)

- **No filename duplicates** with `source-materials/midterms/` — nothing was overwritten.
- **Content overlap (expected):** files 1, 5, 7–10 cover Division III (Metaphors)
  and Division IV (PIME), which the app currently marks
  `Possible not included in the exam` under the midterms cutoff (Drucker MBO).
  These badges should be re-scoped to **Finals** rather than treated as
  out-of-scope. No app content was changed in this pass.
- **New finals-only topics** with no current app coverage: Group Theory /
  Successful Groups (2–3), Decision Making (6), Change (11), Leadership (12).

## Suggested next steps

1. Decide PDF hosting: Git LFS, compressed copies, or external drive links.
2. OCR or manually transcribe slide text before authoring reviewer sections.
3. Add a Finals compartment to the app (routes/content), flipping the
   Division III/IV scope badges from midterms-excluded to finals-included.

## Compartment status (December 2026)

- DONE: `/finals` is now a standalone **Finals Reviewer** — all 12 topics
  arranged from `PA 111 finals_raw notes.pdf` in
  `src/data/finalsReviewer.ts`, each with links to its essay questions.
- DONE: the finals essay bank (`src/data/finalsQuestions.ts`) cites only
  finals sources (`FIN` raw notes + `DECK` slide decks). Midterms keys
  (RS1/CONS/NOTES/REV) were removed from the finals compartment.
- The midterms reviewer (`/reviewer`) and finals reviewer (`/finals`) no
  longer link into each other per-topic; only the compartment-level
  cross-navigation buttons remain.
