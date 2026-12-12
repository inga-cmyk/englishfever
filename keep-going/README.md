# Keep Going – handoff for the next AI agent (12.12.2026)

Self-paced English course "Keep Going: English for Learning That Lasts" on **englishfever.com** (WordPress + Tutor LMS Pro 4.2.4 + H5P + AI Engine + Code Snippets).
Three levels: **B1 · Keep Going** (course 11643, published, no learners yet – first invitation goes out on Monday 14.12.2026), **B2 · Keep Going** (course 11768, draft), **A2** (not created yet).
The teacher (owner of the site) speaks Latvian: talk to her in Latvian; all lesson content is in English.

This folder is a snapshot. **The live site and the teacher's claude.ai project "Materials Designer" are the source of truth**; if they differ from these files, trust the site and tell the teacher.

## Files
| File | What it is |
|---|---|
| `docs/KeepGoing_BLUEPRINT_all_levels.md` | Master plan and **all teacher rules** (structure, daily parts §2a, lesson template §3, rules §6, pre-delivery checklist §6a). Read it first, completely. |
| `docs/KeepGoing_B1_update_2026-12-12.md` | Current B1 state and ids (wins over the older B1 handoff) + samples made on 12.12 |
| `docs/HANDOFF_2026-12-10_KeepGoing_B1.md` | Older B1 handoff: content rules, build pipeline, voices, practice-app ids |
| `docs/KeepGoing_LEVEL_B2.md`, `docs/KeepGoing_LEVEL_A2.md` | Level parameters and ids |
| `snippets/` | Copies of the front-end snippets 70 (phrase card slider), 71 (simple recorder), 73 (HTML dictation) |
| `skill/englishfever-lesson-SKILL.md` | The teacher's lesson-design skill (house layout, colours, building blocks, checklist) |

Thematic plans (Claude Docs, owned by the teacher): B1 https://claude.ai/artifact/KM1KUdqPriEWnRPAurPgGH · A2 https://claude.ai/artifact/JG1ChpEhFjVfDpY1myw7xb · B2 https://claude.ai/artifact/2Uj2ss7AyiSZKwcN2TxWox (all are proposals until the teacher and her colleague Madara agree).

## What is built (Unit 1, Lessons 1–2, both B1 and B2)
Each lesson topic = 3 Tutor lessons ("parts") + 1 Tutor quiz, drip = "days after enrollment" (one part a day, one free day a week).

| | B1 (course 11643, topic 11646) | B2 (course 11768, topic 11775) | day |
|---|---|---|---|
| Lesson 1.1 | 11647 | 11791 | 0 |
| Lesson 1.2 | 11966 | 11920 | 1 |
| Lesson 1.3 | 11967 | 11921 | 2 |
| Lesson 1 quiz | 11992 | 11960 | 2 |
| Lesson 2.1 | 11648 | 11792 | 3 |
| Lesson 2.2 | 11968 | 11922 | 4 |
| Lesson 2.3 | 11969 | 11923 | 5 |
| Lesson 2 quiz | 11993 | 11961 | 5 |
| Dictation | HTML (snippet 73) in 1.2 · H5P 1010 in 2.2 | H5P 1007 in 1.2 · H5P 1008 in 2.2 | |
| Lessons 3–16 | single placeholder lessons | single placeholder lessons | |

Samples waiting for the teacher's final word (B1 Lesson 1.2 only): Task 4 with a small image beside the text + **H5P Drag and Drop 1011** (sort verb forms into 3 categories) instead of "Check your examples"; **HTML dictation** (snippet 73) instead of H5P Dictation. When she approves, roll them out to the other parts.

## STEP 1 – Check everything before you change anything
Log in as the admin in the teacher's browser (she gives access). Read lessons with `GET /wp-json/wp/v2/lesson/<id>?context=edit` (X-WP-Nonce = `wpApiSettings.nonce`), Tutor structure with ajax `tutor_course_contents` (`_tutorobject._tutor_nonce`). Do the visual checks on the live pages with screenshots (text extraction does not show colours). Check every row and write down PASS / FAIL with a short note.

**A. Course structure**
1. Both courses: Unit 1 order is 1.1, 1.2, 1.3, Lesson 1 quiz, 2.1, 2.2, 2.3, Lesson 2 quiz, Lesson 3, Lesson 4.
2. Content drip type = "Content available after X days from enrollment"; each part/quiz has the day in the table above. B1 status published, B2 draft.
3. Titles "Lesson N.M | <title>" and "Lesson N quiz | <title>"; no "(copy)" titles; no leftover test quizzes.

**B. Every part (12 lessons)**
4. Starts with "In this part: … Part X of 3 · about NN minutes." – no section nav, no "45 minutes", **no "yesterday/today/tomorrow"** anywhere.
5. Part 1 = Tasks 1–3; Part 2 = "↺ Remember the phrases" (dictation) + Tasks 4–5; Part 3 = Tasks 6–8 (+ Bonus video at the very end of Part 3, before Lingo) + Sources as the very last element. Task numbers 1–8 in order.
6. Every part ends with the Lingo box + the right chatbot (B1 `chatbot-hjn38r`, B2 `chatbot-kgb2lg`).
7. Number of `[h5p id]` = number of H5P contents loaded on the page; each loads; no Reuse/Embed toolbar.
8. Phrase cards (Part 1): HTML slider, ink + highlighter colours, no IPA, cards = phrases = play buttons, every card mp3 returns 200, Listen / Say it / You buttons appear, the page does not jump on load.
9. Grammar (Part 2): ✓ examples green #2E7D32, ✗ examples red #C62828 with their key words; negation n't/not as a separate pink span; formula chip colours as in the skill.
10. Dictation: audio returns 200, answers accepted without capitals/apostrophes; the dictation comes after the phrase cards and the vocabulary exercise, never before.
11. Recorder (Part 3): `<div class="ef-rec">[audio-editor hide-draft-btn="true" button-text="Send to my teacher"]</div>`; only record, play, waveform, title and the "Send to my teacher" button are visible.
12. AI forms (Tasks 1 and 8) show their placeholders; the level's form ids, not another level's (no `KG-` codes in B2, no `KGB2-` in B1).
13. No `<style>`, no `<!-- wp:` comments in lesson content; inline styles intact (Tutor's tutor_save_lesson strips them – if a lesson looks unstyled, restore from the previous revision).

**C. Quizzes (4)**
14. 10 multiple-choice questions, only grammar + vocabulary of that lesson (none about texts, listening or video), each with an explanation, exactly one correct answer (except items marked "choose all"), passing grade 70 %, 10 attempts, answers revealed.

**D. Snippets** 70, 71, 73 active; their live code matches `snippets/` in purpose.

Then report to the teacher (in Latvian): what passed, what failed, what you could not check (listening to audio, video answers – she does that). **Do not fix anything before she has seen the report**, unless it is a clearly verifiable error (then fix it and say so).

## STEP 2 – Continue
Wait for the teacher's instructions. Next likely tasks: roll out the approved samples (drag-and-drop Task 4, HTML dictation), update the B1 course description (still says "45 minutes per lesson / 2 lessons a week"), build Lesson 3 ("Not lazy, just stuck") for B1 and B2 as 3 parts + quiz, then A2.
Follow the blueprint for every new lesson, use the skill's building blocks, and run the checklist (blueprint §6a + skill 4b) on the live page before you report a lesson as done.

## Working rules that cost time to learn
- The teacher decides drip, publishing and enrolment; never publish a course or enrol learners yourself.
- Site-wide code (new snippets, global settings) needs her explicit yes first.
- Don't touch other courses or colleague Madara's content unless asked.
- In the Chrome tool, raw HTML/URLs with query strings are blocked from output: work on the DOM in the page and print only text, counts and outlines; never try to get around the filter.
- ElevenLabs costs credits: one take per line, no retries by re-generating.
