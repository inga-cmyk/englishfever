# Keep Going — shared blueprint (A2 · B1 · B2)

The master plan for all three levels of the course. Topics, unit/lesson titles, structure and every teacher rule are the same at every level. **Tasks do not have to be near-copies across levels (teacher, 10.12.2026):** keep the lesson topic, but a level may treat it more deeply (B2) or more simply (A2), or from a different angle, with its own texts, characters and tasks. Built lessons (B1 L1–L2, B2 L1) stay as they are for now; the teacher is waiting for colleague Madara's suggestions before any changes. Build details and ids per level: `claude/HANDOFF_2026-12-10_KeepGoing.md` (B1), `claude/KeepGoing_LEVEL_A2.md`, `claude/KeepGoing_LEVEL_B2.md`.

## 1. Purpose and audience
- Continuation course for the teacher's existing groups (A2, B1, B2) when their current courses end, and from **January 2027** a **paid course for new clients** (B1 version also used as a free trial).
- Topic: learning itself — why we stop, what gets in the way, laziness/procrastination, fossilized mistakes, fear of speaking, habits, community, teacher support, AI as a study partner, goals. Advice works beyond language learning (links to the teacher's master's thesis on engagement).
- End product: each learner's personal SMART goal and plan (L8, revisited in L16). January = fresh start for some, but never emphasise it.
- Never refer to a previous course; never call grammar "revision" — grammar is recycled covertly.

## 2. Structure (identical at every level)
- 4 units × 4 lessons, 1 academic hour (~45 min) each; all four skills; unit quiz at the end of each unit at "+1" difficulty (TutorLMS quiz).
- Content drip by days after enrollment, one part a day (see 2a). Do not use dated drip (it locks lessons even for admins and blocks preview/editing).

| Unit | Lesson | Title |
|---|---|---|
| 1 Why we stop | 1 | Use it or lose it? |
| | 2 | What gets in the way? |
| | 3 | Not lazy, just stuck |
| | 4 | Start again, smaller |
| 2 Habits that stick | 5 | How habits really form |
| | 6 | Ten minutes a day |
| | 7 | If… then… plans |
| | 8 | My SMART goal |
| 3 Speak up | 9 | Afraid to speak |
| | 10 | Mistakes that stick |
| | 11 | Feedback that helps |
| | 12 | My speaking challenge |
| 4 You're not alone | 13 | Learning together |
| | 14 | What a teacher adds |
| | 15 | AI as a study partner |
| | 16 | My plan from here |

## 2a. Daily parts and topic quizzes (decided 11.12.2026, built in B2 L1–L2)
- Each lesson topic = **3 Tutor lessons ("parts") + 1 Tutor quiz**, so learners have something to do almost every day: 2 topics a week = 6 parts a week, one day free (never announced in writing). Nothing in a lesson is marked "optional": everything is done at the learner's own pace.
- Titles: "Lesson N.1 | <title>", "Lesson N.2 | <title>", "Lesson N.3 | <title>", then "Lesson N quiz | <title>". Slugs like b2-lesson-1-1-use-it-or-lose-it.
- Split: **Part 1** (~30 min) intro + Task 1 Start with you, Task 2 Listen, Task 3 phrase cards + vocabulary H5P. **Part 2** (~25–30 min) intro + "↺ Remember the phrases" card (dictation, same colour as Task 3, no task number) + Task 4 Notice the grammar + Task 5 Choose all possible forms. **Part 3** (~30–40 min) intro + Task 6 Read + Task 7 Record + Task 8 Write + **Bonus video always at the very end of Part 3** (after Task 8, before the Lingo box and Sources) + Sources. Every part ends with the Lingo box + chatbot. Task numbers stay 1–8 across the three parts. Each part opens with "<strong>In this part:</strong> … <em>Part X of 3 · about NN minutes.</em>" (no section nav).
- **Topic quiz** (Tutor quiz, after Part 3): 10 questions **only on the topic's grammar and vocabulary** (about 5 + 5) — never on the content of the reading text, the listening or the video; all type multiple choice (a "choose all correct answers" item may have two correct options), answer explanation on each; settings: questions in order, multiple attempts (10), passing grade 70%, reveal answers after submission, single-question layout. Created with ajax `tutor_quiz_builder_save` (course_id, topic_id, payload JSON {post_title, quiz_option, questions}, content_drip_settings[after_xdays_of_enroll]).
- **Content drip = "Content available after X days from enrollment"** (course setting), because learners start on different days. Days: part index from 0 (L1.1 = 0, 1.2 = 1, 1.3 = 2, L2.1 = 3 … 2.3 = 5), skipping one day every 7 (L3.1 = 7); the quiz has the same day as Part 3. Set the lesson value with ajax `tutor_save_lesson` (content_drip_settings[after_xdays_of_enroll]) — **this call strips inline styles from the content**, so restore the content from the previous revision with REST right after (or set drip before writing content). Order inside a topic with ajax `tutor_update_course_content_order` (tutor_topics_lessons_sorting).

- **Never link a part to "yesterday"** (or "today/tomorrow"): learners don't study every day. Refer to "Part 1", "this lesson" etc. (teacher, 12.12.2026).

## 3. Lesson template (task order used in L1–L2)
Nav (Listen / Grammar / Read / Speak & write) + "In this lesson" intro, then:
1. **Start with you** (teal) — 2 personal questions + "Phrases to help you" (phrases only, mirroring each question's verb/tense) + AI Engine form (saved to Student answers).
2. **Listen** (blue) — ElevenLabs audio (monologues in a 2-column grid, or a joined dialogue), realistic image, H5P comprehension, transcript in `<details>`.
3. **Vocabulary** (pink) — phrase cards (HTML slider with audio, see §6) first, then H5P exercise (DragText / choose the better phrase). One answer per gap.
4. **Notice the grammar** (purple) — short concrete text (message/email) using the hidden grammar, formula chips, grammar reference with ✓ green / ✗ red examples, key grammar bold + underlined, "Check your examples" key.
5. **Choose all possible forms** (amber) — H5P Question Set, every question type "multi"; then "Want more practice?" box with practice.englishfever.com links (one combined topic where it exists).
6. **Read / research** (blue) — short article built on real research (with audio, read by a different voice), H5P quiz. (Sources go at the very bottom of the lesson, see below.)
7. **Record** (green) — speaking prompts + `<div class="ef-rec">[audio-editor hide-draft-btn="true" button-text="Send to my teacher"]</div>` (the `ef-rec` wrapper + snippet 71 "EF: Simple audio recorder" leave only record, play, waveform, title and send; added 11.12.2026) + self-check.
8. **Write / plan** (amber) — AI Engine form with feedback + phrase box + self-check.
- **Bonus** (teal) where a good video exists — YouTube nocookie embed starting at the practical part, "Before you watch: key words" (2-column grid), "While you watch" open questions each with its own `<details>` Answer, last question personal.
- **Lingo box** (teal, after everything, before Sources) — "💬 Need help? Ask Lingo" + 2-sentence explanation (ask about words, grammar, phrases; Latvian on request; checks own sentences step by step; no task answers) + the level's chatbot shortcode (floating window, bottom right). Text identical in every lesson (A2 version in simpler English).
- **Sources** — the last element of the lesson, outside any task card: a plain `<details>` with summary text just "Sources" (margin-top 28px).

## 4. Content per lesson (shared ideas, research, characters)
Characters are fluent English speakers who learn ANOTHER foreign language. The ideas and research below are the shared starting point; a level may re-use the same characters, situations and images (as B2 L1 did) or take a different angle on the same topic.

- **L1 Use it or lose it?** Laura (Italian, colleague from Milan), Tom (Spanish), Ilona (French). Article: Ebbinghaus savings; Bahrick 1984 (733 people, 50 years, knowledge stable after 3–6 years, "permastore"); speaking fades first; spacing. Bonus: TED-Ed f2O6mQkFiiw from 2:24 (practice effectively).
- **L2 What gets in the way?** Kate (Japanese) and Mark (German) at the coffee machine; Mark's email to his teacher Anna. Article: Cross 1981 (situational / institutional / dispositional barriers), Stothart, Mitchum & Yehnert 2015 (phone notifications), Buehler, Griffin & Ross 1994 (planning fallacy: estimated ~34 days, real ~56, ~30% on time).
- **L3 Not lazy, just stuck.** Procrastination = emotion regulation, not laziness (Sirois & Pychyl 2013), self-compassion after procrastinating reduces later procrastination (Wohl, Pychyl & Bennett 2010). Video: TED-Ed FWTNMzK9vG4 clips 0:07–1:08 and 3:14–3:48 (opt. 4:18–5:12); key words put off, deadline, avoid, fear of failure, high standards, self-compassion.
- **L4 Start again, smaller.** Tiny habits / starting small (Fogg), "two-minute rule", fresh-start effect (Dai, Milkman & Riis 2014 — mention lightly, no January emphasis).
- **L5 How habits really form.** Lally et al. 2010 (median 66 days, range 18–254; missing one day doesn't ruin it); cue–routine–reward.
- **L6 Ten minutes a day.** Spacing / distributed practice (Cepeda et al. 2006), retrieval practice (Roediger & Karpicke 2006).
- **L7 If… then… plans.** Implementation intentions (Gollwitzer & Sheeran 2006, meta-analysis d≈0.65).
- **L8 My SMART goal.** SMART goals (Doran 1981), goal-setting theory (Locke & Latham 2002), writing goals down and sharing progress. Learners write their own SMART goal (AI form).
- **L9 Afraid to speak.** Foreign language anxiety (Horwitz, Horwitz & Cope 1986), willingness to communicate (MacIntyre et al. 1998).
- **L10 Mistakes that stick.** Fossilization (Selinker 1972), noticing (Schmidt 1990), mistakes as part of learning.
- **L11 Feedback that helps.** Feedback effect sizes (Hattie & Timperley 2007), recasts vs prompts (Lyster & Ranta 1997), self-recording.
- **L12 My speaking challenge.** Learners plan and record a speaking challenge; unit 3 quiz.
- **L13 Learning together.** Social interdependence / peer learning (Johnson & Johnson), accountability partners, study groups.
- **L14 What a teacher adds.** Teacher feedback, structure, motivation (Dörnyei motivational strategies); link to optional live speaking classes.
- **L15 AI as a study partner.** Good and bad uses of AI for learning (practise, get feedback, explain — not do the work); evidence on over-reliance; prompts learners can use. Natural place to practise with Lingo.
- **L16 My plan from here.** Revisit SMART goal from L8, final plan, unit 4 quiz, invitation to continue (live speaking classes / next course).
- Research facts must be verified with sources before writing each article.

## 5. Hidden grammar per lesson (PROPOSED — confirm with the teacher)
B1 L1–L2 and B2 L1 are built; the rest is a proposal. Practice ids: practice.englishfever.com/#/topic/<id>.

| L | A2 | B1 | B2 |
|---|---|---|---|
| 1 | Present simple (routines, adverbs of frequency) | Present simple vs continuous (cmp_pres) ✔ | Present perfect simple vs continuous ✔ |
| 2 | Past simple (regular / irregular) | Past simple vs continuous ✔ | Narrative tenses incl. past perfect |
| 3 | because / so / but | Verb patterns (avoid -ing, decide to) | Verb patterns + regret / wish |
| 4 | going to (plans) | will vs going to | Future continuous / future perfect |
| 5 | Present simple questions + frequency | used to | used to / would / be & get used to |
| 6 | some / any, how much / how many | Quantifiers | Advanced quantifiers & adverbs |
| 7 | when + present (zero conditional) | First conditional | Conditionals with unless / as long as / provided that |
| 8 | want to / would like to / going to | Future forms + time clauses | Future perfect, time clauses |
| 9 | Adjectives of feeling + because | -ed / -ing adjectives | Adjectives + dependent prepositions |
| 10 | Past simple negatives & questions | Present perfect vs past simple | should have / third conditional |
| 11 | should / shouldn't | Modals of advice (should, could, had better) | Reported speech |
| 12 | can / could (ability) | Second conditional | Mixed conditionals |
| 13 | Comparatives | Comparatives & superlatives | Non-defining relative clauses |
| 14 | have to / don't have to | Relative clauses | Passive (advanced) |
| 15 | Imperatives + can | Passive (present / past) | Causative have / get something done |
| 16 | Mixed (going to, can, should) | Mixed (future, conditionals) | Mixed |

## 6. Teacher rules (apply at every level)
- Phrase cards in every lesson = **HTML slider** (not H5P; since 11.12.2026), placed in Task 3 above the H5P exercise, colours "ink + highlighter" (chosen 11.12.2026; the card sits on the block background): card white, border #D9DEE7, inline `color` #1F2A44; counter chip #EEF1F6 / #1F2A44; phrase #1F2A44; sentence #4A5468; phrase inside the sentence bold #1F2A44 on yellow marker #FFE9A8; play button filled #1F2A44 with white icon (playing = colours swapped); Meaning line #EEF1F6. Markup: hint line "**Swipe** or scroll sideways: one phrase at a time →", then `<div class="ef-cards">` (flex, overflow-x auto, scroll-snap x mandatory, side padding `max(0px, calc((100% - min(82%, 440px)) / 2))`) with one `<div class="ef-card">` per phrase (flex 0 0 min(82%, 440px), scroll-snap-align center, centred text, inline `color` #1F2A44): counter chip "1 / 9" → phrase (bold, dark colour) → NEW example sentence (Georgia italic, text colour; phrase inside = bold, dark colour on light background) → `<a class="ef-play" href="…mp3">▶ Play</a>` (Alice reads "phrase. … example") → `<details>` **Meaning** with simple meaning + "**Similar:** …". **No IPA.** All styles inline; no `<style>`/`<script>` in the lesson. Snippet 70 "EF: Phrase card slider" turns `a.ef-play` into a round play/pause button (one audio at a time) and highlights the centre card (Chromium/Safari; elsewhere all cards look the same). Without the snippet the link just opens the mp3. The snippet also adds, under each card, three round buttons: Listen (model), Say it (🎤 records the learner in the browser, max 20 s, nothing saved or sent) and You (plays the learner's recording) to compare. Instruction: "…**listen**, **record** yourself saying each example and compare, then open **Meaning**." The old H5P Dialog Cards (995, 996, 997, 1002) are no longer used in lessons.
- "Phrases to help you": phrases only, no full model sentences, mirroring each question's main verb and tense, labelled per question.
- Texts concrete (what exactly is read / listened to / practised).
- Gap-fill and choice items: exactly one possible answer (check collocations).
- Grammar examples: ✓ green #2E7D32, ✗ red #C62828, key grammar bold + 2px underline in every example; formula chips with fixed colours (skill).
- Grammar questions in H5P always type "multi" (no radio-button hint).
- "Want more practice?" link to the matching practice.englishfever.com topic (one combined topic when available, e.g. cmp_pres, cmp_ps_pc).
- Research sources: always listed, but only as a reference — `<details>` summary **"Sources"** (never "Want to read more?", the papers are not the learners' level), placed as the **very last element of the lesson**, outside the task cards (L1 and L2 changed on 10.12).
- **Lingo chatbot in every lesson of every level** (AI Engine Pro, content-aware, floating window, AI name "Lingo", never gives task answers): A2 → `[mwai_chatbot id="chatbot-cszmc6"]` ("Course Assisstant", A2.2), B1 → `[mwai_chatbot id="chatbot-hjn38r"]` ("B1-2"), B2 → `[mwai_chatbot id="chatbot-kgb2lg"]` ("B2 Lingo", created 10.12 as a copy of B1-2 with B2 default level). Shortcode goes right after the "Need help? Ask Lingo" box. Added to B1 L1 and L2 on 10.12.
- **Dictation** (H5P.Dictation 1.3, added 11.12.2026; model: B2 L1 H5P 1007 "Listen and write"): at the start of Part 2 as the "↺ Remember the phrases" card (never before the phrase cards and the vocabulary exercise); 5 sentences (A2 4–5 short) recycling the lesson phrases/grammar, one ElevenLabs mp3 per sentence (Media Library, `<code>_dictation-N.mp3`), no listening limit, punctuation ignored; H5P has no case option, so give every capitalised word and every word with an apostrophe lowercase / no-apostrophe alternatives with `|` (e.g. `I|i haven't|havent spoken Italian|italian`); the lesson instruction says "Capital letters and apostrophes don’t matter."
- Several audio players → 2-column grid, speaker name above each.
- Mixed accents (British, American, Irish, Australian).
- Video tasks: start at the practical part, key words, open questions with answer under each.
- Images: lessons realistic (ElevenLabs gpt-image), course covers abstract, no people, no landscapes.
- AI forms: marker `[[EF-FORM:CODE]]`, answers between `<<<ANSWERS … ANSWERS>>>`, "Rules for corrections" block, temperature 0.1, feedback level matches the course level.
- No `<style>` and no `<!-- wp:html -->` comments in lesson content (Tutor editor strips/wraps them).
- **No Reuse / Embed on H5P.** Site-wide H5P settings changed 10.12.2026: "Toolbar below content" off, "Allow download" = Never, "Display Embed button" = Never. Don't re-enable them per content.
- Deliver lessons complete: all audio generated, all H5P/forms built, uploaded and previewed before opening.

## 6a. Check before delivery (every lesson, every level — added 11.12.2026)
B1 L1–L2 are the reference: they pass all of these. Do the checks on the saved lesson page, not only on the code, and only then report the lesson as done. Text extraction (get_page_text) does not show colours, so the visual checks need screenshots.
1. **Grammar reference — screenshot every box.**
   - ✓ mark and its key words green `#2E7D32` (bold + 2px underline); ✗ mark and its key words red `#C62828`. Never reuse the ✓ style for ✗ lines.
   - Formula chips and coloured examples keep the fixed colours (auxiliary amber, main verb blue, subject grey, linking word purple, negation pink).
   - Negatives line: the auxiliary part amber and *n't / not* as a separate pink span (B1: *do* + *n't*), e.g. *have* + *n't*, *had* + *n't*. The legend lists only colours used.
2. **Text.** "In this lesson … About 45 minutes." appears once (watch for duplicates after text replacement); no repeated sentences; task numbers 1–8 in order; task titles match the content; ✗ examples are really wrong (not just another possible meaning); gap-fill and choice items have one answer.
3. **Interactive parts on the live page.** Number of H5P contents in `H5PIntegration.contents` = number of `[h5p id]` shortcodes, and each opens; no Reuse/Embed toolbar; every audio file returns 200 and its length is as planned; AI forms show the new placeholders and one test answer gets feedback in the right format; the Lingo shortcode matches the level; the practice link opens the right topic.
4. **Code rules.** No `<style>` and no `<!-- wp:` comments; Sources is the last element; no ids, file names or codes from another level left (e.g. `KG-01`, `kg-01_` audio, B1 form ids, B1 chatbot) — images reused on purpose are the only exception.
5. **Report honestly.** Say which checks were done and which the teacher must still do herself (listening to audio, video answers).

## 7. Working method for three levels
- One new chat per lesson in the Materials Designer project: "Keep Going: lesson N, all levels". Build B1 first, then A2 and B2 on the same topic — adapted or re-angled for the level, not necessarily the same tasks (new texts, audio, H5P, forms).
- Code prefixes: B1 `kg-` / `KG-0N-TN`; A2 `kga2-` / `KGA2-0N-TN`; B2 `kgb2-` / `KGB2-0N-TN` (file names, form codes).
- After each lesson, record ids in the level doc and status in the handoff.

## 8. Course names (decided 10.12.2026)
- Short title with the level first: **"A2 · Keep Going"**, **"B1 · Keep Going"**, **"B2 · Keep Going"**. B1 (11643) and B2 (11768) renamed 10.12; slugs kept (…english-for-learning-that-lasts-b1 / -b2) so links don't break. Use the same pattern when the A2 course is created. "English for Learning That Lasts" can stay in the description.

## 9. Open questions
- Colleague Madara's suggestions on the B2 plan and on how far the levels should differ; built lessons stay unchanged until then.
