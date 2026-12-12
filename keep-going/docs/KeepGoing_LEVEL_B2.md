# Keep Going — B2 level

Follows `claude/KeepGoing_BLUEPRINT_all_levels.md`. Same topics as B1; the B2 lessons may go deeper or take a different angle (teacher, 10.12.2026). Richer language, longer texts and more inference.

## Status
- **Provisional B2 thematic plan (for agreeing with colleague Madara):** Claude Doc "Keep Going (B2) – provizorisks tematiskais plāns", https://claude.ai/artifact/2Uj2ss7AyiSZKwcN2TxWox (10.12.2026). It holds the B2 grammar and vocabulary per lesson; once agreed, it replaces the B2 column of the blueprint grammar grid. Built lessons stay unchanged until Madara's suggestions arrive.
- **TutorLMS course created 10.12.2026:** title **"B2 · Keep Going"** (renamed 10.12; was "Keep Going: English for Learning That Lasts (B2)"), course id **11768**, slug keep-going-english-for-learning-that-lasts-b2 (kept). Difficulty Intermediate, content drip "by date". Description adapted from B1. Cover: abstract ribbons image (media **11834**, made by the teacher in Gemini, 2560×1440).
- Topics: Lesson bank 11769 (auto), Unit 1 11775 (L1–4: 11791, 11792, 11793, 11794), Unit 2 11776 (L5–8: 11787, 11788, 11789, 11790), Unit 3 11777 (L9–12: 11783, 11784, 11785, 11786), Unit 4 11778 (L13–16: 11779, 11780, 11781, 11782). Lesson 7 title "If… then… plans".
- **Drip dates: the teacher sets them herself.** No unlock dates are set on any B2 lesson (cleared 10.12 on her request): dated drip locks lessons even for admins and makes editing/previewing very hard. Do not set dates unless she asks.
- Course status: created as a draft; found **published** on the evening of 10.12 (not published by Claude). Enrol the group when the teacher says so.
- Use: the teacher's B2 group starts when its current course ends (from the week of 14.12.2026); paid course for new clients from January 2027.
- Lingo chatbot for B2: `[mwai_chatbot id="chatbot-kgb2lg"]` ("B2 Lingo").
- Lessons built: **L1, L2** (10.12.2026), split into parts on 11.12.2026 (blueprint §2a): L1.1 11791, L1.2 11920, L1.3 11921, Lesson 1 quiz 11960; L2.1 11792, L2.2 11922, L2.3 11923, Lesson 2 quiz 11961. Dictations: H5P 1007 (L1), 1008 (L2), audio kgb2-0N_dictation-1…5 (Will). Course drip = days after enrollment (0,1,2 / 3,4,5). Bonus video of L1 is at the end of L1.3. L3–L16 are still single empty lessons (split them when built).

## Level parameters
- **Reading texts:** 250–320 words; article in Task 6 can include two findings, a limitation of the research and a hedged conclusion (may, seems to, suggests).
- **Listening:** 60–90 s per monologue (L1 came out 45–57 s), dialogues up to ~2 min; natural speed, contractions, some idioms, interruptions; accents mixed. Questions include inference (attitude, implied meaning), not only facts.
- **Vocabulary:** 8–10 items per lesson, idiomatic phrases and collocations, phrase cards with meaning + synonyms + register note when useful.
- **Grammar:** per the provisional plan doc; practice ids from the B2+ list (narrative_b2, cond_third, cond_mixed, rep_statements …). There is no combined present perfect simple/continuous topic in the app; L1 links to present_perfect_continuous.
- **Task 1 / 8 questions:** opinion and reflection; phrase frames include hedging and linking.
- **Speaking (Task 7):** 2–3 minutes, structured steps.
- **Writing (Task 8):** 120–180 words; AI feedback in B2 language with a "Range" line and an improved version.
- **H5P:** 8 items; distractors closer in meaning. No Reuse/Embed (site-wide setting).
- **Video bonus:** full video at natural speed, fewer key words, deeper questions.
- **Unit quiz:** +1 difficulty = B2+/C1-.

## How L1 was built (reuse for L2+)
- Lesson HTML = B1 lesson HTML cloned in the browser (DOMParser), texts replaced node by node, then ids swapped (h5p, mwai_form, chatbot, [audio mp3] in order), PUT to wp/v2/lesson/<id>. Raw lesson HTML cannot be printed through the Chrome tool (output filter "cookie/query string"), so work on the DOM in-page and print only plain text / outlines.
- B1 images reused (kg-01_* image files).
- AI forms cloned from B1 forms via REST wp/v2/mwai_form: change the JSON block attributes AND the URL-encoded copies inside the form HTML (message, placeholders, max_tokens, rows); give block ids a "b2" suffix. Extra B2 correction rule: present perfect simple vs continuous often both correct.
- H5P cloned from B1 params (page=h5p_new, action=create).

## Ids
| L | Lesson id | H5P | Forms | Audio (media ids) | Notes |
|---|---|---|---|---|---|
| 1 | 11791 | phrase cards = HTML slider (old H5P 997 not used), listening 999 (SingleChoiceSet), vocab DragText 998, grammar 1000 (QuestionSet multi), reading 1001 | 11797 KGB2-01-T1, 11798 KGB2-01-T8 | kgb2-01_t2_laura 11800 (Liz), _tom 11801 (Daniel), _ilona 11802 (Sinéad), kgb2-01_t6_article 11803 (Will), cards 11804–11812 (Alice) | Grammar: present perfect simple vs continuous. Phrases: get rusty, be out of practice, lose touch with, come flooding back, pick up where you left off, fall by the wayside, brush up on, keep your hand in, on the tip of your tongue. Article "Forgotten – or just hard to reach?" (Ebbinghaus; Bahrick 1984, 733 people; limitation: cross-sectional). Bonus TED-Ed f2O6mQkFiiw whole video. ElevenLabs flow X81Qe1gRjWJLzVJpDdC6. |
| 2 | 11792 | phrase cards = HTML slider (old H5P 1002 not used), listening 1003 (SingleChoiceSet), vocab 1004 (SingleChoiceSet, choose the better phrase), grammar 1005 (QuestionSet multi), reading 1006 | 11864 KGB2-02-T1, 11865 KGB2-02-T8 "Plan for a bad week" | dialogue kgb2-02_t2_dialogue 11863 (15 lines joined, 1:42; Kate = Sinéad, Mark = Alex; line files deleted), kgb2-02_t6_article 11853 (Liz), cards 11854–11862 (Alice) | Grammar: narrative tenses incl. past perfect simple/continuous; practice link narrative_b2. Phrases: bite off more than you can chew, have a lot on your plate, juggle, be swamped with, get sidetracked, run out of steam, slip through the cracks, put sth on the back burner, go out of the window. Mark's email to Anna (grammar text). Article "Why good plans fall apart" (Cross 1981; Stothart et al. 2015, 166 students, limitation: short lab task; Buehler et al. 1994, 37 students, 33.9 vs 55.5 days, ~30%, worst-case 48.6 also too optimistic). B2 angle: "plan for a bad week, not a perfect one". B1 images reused. ElevenLabs flow W3AHLq40H1kzK1dwQcV8. |
