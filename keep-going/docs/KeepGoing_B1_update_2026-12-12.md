# Keep Going B1 – update 12.12.2026

Adds to `claude/HANDOFF_2026-12-10_KeepGoing.md` (B1). Where they differ, this file wins.

## Update 12.12.2026 – daily parts (blueprint §2a)
- Course drip switched to **"Content available after X days from enrollment"** (12.12). The old by-date list below is no longer used.
- Unit 1, L1 and L2 split into parts + topic quiz: **L1.1 11647 (day 0), L1.2 11966 (1), L1.3 11967 (2), Lesson 1 quiz 11992 (2); L2.1 11648 (3), L2.2 11968 (4), L2.3 11969 (5), Lesson 2 quiz 11993 (5)**. Slugs b1-lesson-N-M-…. L3 11649 and L4 11650 are still single placeholder lessons (split when built: days 7–9, 10–12).
- Dictations ("↺ Remember the phrases", start of Part 2): H5P **1009** (L1, present simple/continuous + L1 phrases) and **1010** (L2, past simple/continuous + L2 phrases), audio kg-0N_dictation-1…5 (Will), ElevenLabs flow nfHDDCOhhMpPkGq0teMp.
- Quizzes: 10 multiple-choice questions each, 5 vocabulary + 5 grammar, no questions on texts/listening/video.
- Bonus video of L1 is at the end of L1.3.
- Course description still says "About 45 minutes per lesson / 2 lessons a week" – to update.
- Phrase cards are now the HTML slider (no H5P 995/996 in lessons), recorder = simplified `ef-rec` version.


## Samples made 12.12.2026 (B1 L1.2, for the teacher to review)
- **Task 4 new layout**: small image beside Laura's message (flex, image max 240px), instruction above, then **H5P Drag and Drop 1011** "Sort the verb forms" (9 verb forms → (a) Habits and facts / (b) Things happening now / for a while / (c) Things that are changing; canvas 1000×345, zones x 0/34/68 %, width 20em), then the grammar reference. "Check your examples" details removed. Never let a big image separate the instruction from the text, and keep answer checks right under the text.
- **HTML dictation** (snippet 73 "EF: Dictation") replaces H5P 1009 in L1.2: `<div class="ef-dict">` + one `<div class="ef-dict-item" data-text="sentence" data-audio="mp3">` per sentence. Learners see ▶ Listen / ▶ Slower (0.7×, same mp3), a word counter and word bars, Check / Show answers / Try again; case, apostrophes and punctuation ignored; mistakes shown word by word. H5P 1009 is no longer in the lesson (not deleted). If approved, use it for all dictations instead of H5P Dictation.

- 12.12: all "yesterday" wording removed from B1/B2 parts (card title "Remember the phrases", instruction "…the phrases from Part 1?"). HTML dictation v2: per-sentence Check / Show answer, learner's own words shown green/red, ___ for missing words, input stays editable, global Check all / Start again. Other parts keep H5P dictation for now; switch later.
