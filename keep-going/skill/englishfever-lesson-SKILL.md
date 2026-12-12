---
name: "englishfever-lesson"
description: "Use when creating, drafting or formatting an English Fever (englishfever.com) lesson or exercise, so tasks follow the house lesson structure and coloured-card design."
---

# English Fever lesson design

Model lesson: "Out the door on time" (course My English / English Reboot). Every new lesson follows this structure and look unless the user says otherwise. Talk to the user in Latvian; the lesson content itself is in English.

**Deliver complete lessons.** The teacher wants every lesson finished in one go: texts written, audio generated, images made, H5P tasks built and everything uploaded. Do not hand back steps for the teacher to finish ("upload these files", "enter this into H5P"). If a step truly cannot be done with the tools available, say exactly which step, why, and what would unblock it.

**Test before going live.** On englishfever.com a lesson saved inside a published course is live at once. Build and check new lessons in an unpublished or pilot course first.

Lessons are WordPress pages built from **Custom HTML blocks** (`<!-- wp:html -->` … `<!-- /wp:html -->`), all styles inline, interactive parts as H5P shortcodes `[h5p id="N"]`.

## 1. Lesson structure

Four sections, in this order: **Vocabulary → Grammar → Reading → Speaking**. The page opens with a nav of four section buttons; each section starts with an `<h2 id="ef-…">`. Tasks are numbered continuously across the whole lesson (1, 2, 3 …), not per section. Typical lesson = 8 tasks:

| # | Section | Task type | Pattern |
|---|---|---|---|
| 1 | Vocabulary | Gap fill (H5P drag & drop) | 6–8 sentences, one target phrase per gap. Instruction: "Drag a word or phrase into each gap. Select **Check** for feedback." |
| 2 | Vocabulary | Match words to definitions | Reading box with a story paragraph (8–10 sentences), target phrases in `<strong>`; then H5P where learners type the matching phrase for each definition. Two instructions: "**Read** the paragraph and notice the bold phrases." (before) and "**Practise** by typing the matching phrase for each definition. Select **Check** to see which answers are correct." (after). |
| 3 | Vocabulary | Choose the better phrase (H5P) | One sentence per item, two options. "Choose one phrase per sentence. You’ll get feedback after each choice." |
| 4 | Grammar | Noticing | Instruction, grid of 2–3 category boxes (h4 + one-line definition), reading box with a short text, **Grammar reference** block (border-top divider, h4, grid of boxes: form as h4 → use → italic examples with ✓/✗, then a "Negatives and questions:" line), and a `<details>` **Check your examples** with the answers grouped (a)/(b)/(c). |
| 5 | Grammar | Controlled practice (H5P) | 6–8 items, sentence with a ______ gap, select every correct form. "Select **every** form that fits. There may be one, two or three. Select **Check** before moving on." |
| 6 | Speaking (grammar) | Personalised speaking | Instruction with a clear target in bold ("Use **used to** and **would** at least five times"), box **Speaking prompts** (`<ol>`, 4–5 questions; the last one can practise a contrasting form, marked in brackets), `<details>` **Self-check** (3 self-check bullets only, no sample answer). |
| 7 | Reading | Article + H5P quiz | Article title as task title. Instruction, reading box with ~3 paragraphs (≈200–250 words), "Select **Check** after each question to see the explanation.", H5P quiz (1 main-idea question + matching examples to ideas, ~6 questions, with explanations). |
| 8 | Speaking | Discussion | Box **A. Discuss** (`<ol>`, 5–6 questions, each recycling one target phrase in bold); grid of two boxes **B. Agree or disagree** ("How far do you agree with each statement?" + 3-item `<ul>`, pink border) and **C. Two-minute debate** (Student A vs Student B, swap sides; green border); box **Final question** (one practical scenario); `<details>` **Phrases to use** (6 discussion phrases with …); `<details>` **Self-check** (3 self-check bullets only, no sample response). |

Content rules:
- 6–8 target vocabulary items (phrasal verbs / collocations / idioms); the same set is used in tasks 1, 2, 3 and recycled in task 8.
- One grammar point per lesson: noticing (4) → controlled practice (5) → freer speaking (6).
- One common theme running through the texts (e.g. family mornings → blame and responsibility).
- Instructions: one or two short sentences, imperative, key words in bold (**Read**, **Practise**, **Check**, **every**), always say how feedback is given.
- Task titles: short, start with a verb ("Complete the sentences", "Choose all possible forms", "Talk about your childhood"); the reading task uses the article title.
- Sensitive speaking questions get a soft opt-out: "(Share only what you want to.)".
- Every task has self-check: H5P Check, a `<details>` answer key, or a short `<details>` **Self-check** list. Do not add sample answers/responses.

## 1a. Level (CEFR)

Every lesson targets one CEFR level. Ask for it if not given. Fit all texts, tasks, instructions and audio to that level:

| | A2 | B1 | B2 | C1 |
|---|---|---|---|---|
| Story (task 2) | 5–6 short sentences | 7–8 sentences | 8–10 sentences | 8–10 sentences, varied structure |
| Article (task 7) | ≈120–150 words | ≈160–200 words | ≈200–250 words | ≈250–320 words |
| Sentences | Mostly simple, *and / but / because* | Some subordinate clauses | Complex sentences, relative clauses | Full range, inversion, nominalisation |
| Target vocabulary | High-frequency words, simple collocations, literal phrasal verbs | Common phrasal verbs and collocations | Less literal phrasal verbs, idioms, collocations | Idioms, register-specific and nuanced items |
| Typical grammar | present/past simple, going to, comparatives, can/have to | present perfect, past continuous, first/second conditional, used to | third/mixed conditionals, passive forms, reported speech, wish | inversion, cleft sentences, advanced modals, participle clauses |
| Speaking task 6 target | 3 uses of the form | 4 uses | 5 uses | 5+ uses, incl. contrasting form |
| Quiz (task 7) | Literal detail questions | Main idea + detail | Main idea, inference, matching examples | Inference, attitude, purpose |
| Audio pace | Slow, clear, short pauses between sentences | Moderate | Natural | Natural, may include fast or overlapping speech in dialogues |

Rules:
- Instructions stay one level easier than the content (at A2 use only the simplest words).
- Words outside the level that the text truly needs are glossed in brackets or replaced.
- Before delivery, check every text against the row for its level and say in one line which level checks were made.

## 2. Colour palette

| Name | Card bg | Border | Header / dark text | Used for |
|---|---|---|---|---|
| Teal | #E3F7F4 | #91CBC4 | #075D63 | task 1, Vocabulary nav button |
| Blue | #EAF2FF | #A6BFE4 | #244B87 | tasks 2 and 7, Reading nav button |
| Pink | #FBEAF1 | #DBAFC2 | #823E5D | task 3, "B. Agree or disagree" box |
| Purple | #F3EBFA | #C8ABDF | #633D80 | task 4, Grammar nav button |
| Amber | #FFF4DD | #E8C883 | #805111 | tasks 5 and 8, Speaking nav button |
| Green | #EAF5E8 | #ACCAA6 | #315C3D | task 6, "C. Two-minute debate" box |

Section h2 colours: Vocabulary #103b3b · Grammar #492d5e · Reading #243b64 · Speaking #57370f.
Inside a card, every border, h4 colour and summary colour uses that card's Border / Dark colour. Adjacent cards never share a colour.

## 3. Exact HTML building blocks

Use these verbatim, changing only colours, ids, numbers and text. WordPress strips CSS properties it does not allow (e.g. `place-items`), so use only the properties shown here; for centring use `align-items` + `justify-content`. Each nav, h2 and section goes in its own `<!-- wp:html -->` … `<!-- /wp:html -->` block.

**Nav (top of page)**
```html
<nav style="display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,130px),1fr)); gap: 8px; margin: 0 0 22px;" aria-label="On this page"><a style="display: block; text-align: center; padding: 11px 9px; border-radius: 9px; border: 1px solid #91CBC4; background: #E3F7F4; color: #075d63; font-weight: bold; text-decoration: underline;" href="#ef-vocabulary">Vocabulary</a><a style="display: block; text-align: center; padding: 11px 9px; border-radius: 9px; border: 1px solid #C8ABDF; background: #F3EBFA; color: #633d80; font-weight: bold; text-decoration: underline;" href="#ef-grammar">Grammar</a><a style="display: block; text-align: center; padding: 11px 9px; border-radius: 9px; border: 1px solid #A6BFE4; background: #EAF2FF; color: #244b87; font-weight: bold; text-decoration: underline;" href="#ef-reading">Reading</a><a style="display: block; text-align: center; padding: 11px 9px; border-radius: 9px; border: 1px solid #E8C883; background: #FFF4DD; color: #805111; font-weight: bold; text-decoration: underline;" href="#ef-speaking">Speaking</a></nav>
```

**Section heading** (ids: ef-vocabulary, ef-grammar, ef-reading, ef-speaking)
```html
<h2 id="ef-grammar" style="margin: 34px 0 10px; color: #492d5e; font-size: clamp(1.55rem,3vw,1.85rem); line-height: 1.18; font-weight: 760;">Grammar</h2>
```

**Task card shell**
```html
<section style="margin: 18px 0 24px; border: 1px solid #91CBC4; border-radius: 16px; background: #E3F7F4; color: #263447; overflow: hidden;" aria-labelledby="ef-task-1">
<h3 id="ef-task-1" style="display: flex; align-items: center; gap: 12px; margin: 0; padding: 13px clamp(13px,3vw,23px); background: #075D63; color: #fff; font-size: clamp(1.05rem,2.4vw,1.27rem); font-weight: 730; line-height: 1.28;"><span style="display: inline-flex; align-items: center; justify-content: center; line-height: 1; flex: 0 0 32px; width: 32px; height: 32px; border: 1px solid #FFFFFFAA; border-radius: 8px; background: #FFFFFF22; color: #fff;">1</span>Complete the sentences</h3>
<div style="padding: clamp(12px,3vw,20px); line-height: 1.62;">
<!-- instruction, boxes, H5P, details -->
</div>
</section>
```

**Instruction paragraph**
```html
<p style="margin: 0 0 12px; color: #243348; line-height: 1.52;">Drag a word or phrase into each gap. Select <strong>Check</strong> for feedback.</p>
```

**H5P wrapper** (border = card border colour; id from the user, otherwise placeholder `[h5p id="XXX"]`)
```html
<div style="margin: 12px 0 0; padding: clamp(5px,2vw,14px); border: 1px solid #91CBC4; border-radius: 11px; background: #fff; min-width: 0;">[h5p id="962"]</div>
```

**Reading box** (border-left = card border colour; inner paragraphs `margin: 0 0 0.85em;`, last one `margin: 0 0 0;`)
```html
<div style="margin: 12px 0 15px; padding: clamp(13px,3vw,23px); border-left: 4px solid #A6BFE4; border-radius: 5px 10px 10px 5px; background: #fff; color: #222c35; font-family: Georgia,serif; font-size: 1.08rem; line-height: 1.7;">
<p style="margin: 0 0 0;">Text with <strong>target phrase</strong> …</p>
</div>
```

**Image in a reading text** (one per reading box: the story in task 2, the grammar text in task 4, the article in task 7). Claude generates the images (JPG, about 1400 px wide, realistic AI-generated style; ElevenLabs connector image tools when connected) and uploads them to the Media Library, unless the teacher supplies her own. The image is the FIRST child inside the reading box, above the text, never a separate `<p>` between sections. Remove WordPress classes (`aligncenter size-large wp-image-…`), keep the `src` (the 1024 px "large" size is fine), and always add a one-sentence descriptive English `alt`:
```html
<img src="…/image-1024x576.jpeg" alt="Two teenagers in hoods walking to school in the rain, one eating a piece of toast." style="display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; margin: 0 0 16px; border-radius: 8px;">
```
WordPress keeps all of these CSS properties.

**Box grid + white box with h4** (grid min width: 155px for category boxes, 172px for grammar reference, 235px for the B/C pair; a single box is used without the grid)
```html
<div style="display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,155px),1fr)); gap: 9px; margin: 12px 0;">
<div style="min-width: 0; padding: 12px 14px; border: 1px solid #C8ABDF; border-radius: 9px; background: #fff; color: #263447;">
<h4 style="margin: 0 0 6px; color: #633d80; font-size: 1.02rem; line-height: 1.3; font-weight: 720;">Repeated actions</h4>
Things that happened again and again.
</div>
</div>
```
Lists inside boxes: `<ol>` / `<ul>` with `<li style="margin: 7px 0;">`.

**Grammar reference block**
```html
<div style="border-top: 1px solid #C8ABDF; padding-top: 10px;">
<h4 style="margin: 0; color: #633d80; font-size: 1.1rem;">Grammar reference</h4>
<!-- box grid (172px) with one box per form: h4 = form, then use + <em>examples</em> ✓ / ✗ -->
<p style="margin: 6px 0 0;">Negatives and questions: <em>didn't use to</em> · <em>Did you use to …?</em></p>
</div>
```

**Colour-coded grammar formula** (visual learners). Every grammar structure in task 4 (Grammar reference) gets a formula card: the formula as coloured chips, then one example sentence where each part is underlined in the same colour, then a one-line legend. Put it as the first box of the Grammar reference block (or inside a reference box, one formula per form). The colours have a FIXED meaning in every lesson — never reassign them:

| Part | Chip bg / border / text | Examples |
|---|---|---|
| Linking word / conjunction | #F3EBFA / #C8ABDF / #633d80 | If, when, unless, as soon as |
| Auxiliary / modal | #FFF4DD / #E8C883 / #805111 | had, would have, will, used to, have/has, be |
| Main verb form | #EAF2FF / #A6BFE4 / #244b87 | past participle, base form, -ing, V2 |
| Subject / object / rest | #F1EFE8 / #D3D1C7 / #444441 | subject, object |
| Negation | #FBEAF1 / #DBAFC2 / #823e5d | not, didn't, never |

```html
<div style="min-width: 0; padding: 12px 14px; border: 1px solid #C8ABDF; border-radius: 9px; background: #fff; color: #263447;">
<h4 style="margin: 0 0 10px; color: #633d80; font-size: 1.02rem; line-height: 1.3; font-weight: 720;">Third conditional</h4>
<p style="margin: 0; line-height: 2.3;"><span style="padding: 5px 10px; border-radius: 7px; background: #F3EBFA; border: 1px solid #C8ABDF; color: #633d80; font-weight: bold;">If</span> + <span style="padding: 5px 10px; border-radius: 7px; background: #F1EFE8; border: 1px solid #D3D1C7; color: #444441;">subject</span> + <span style="padding: 5px 10px; border-radius: 7px; background: #FFF4DD; border: 1px solid #E8C883; color: #805111; font-weight: bold;">had</span> + <span style="padding: 5px 10px; border-radius: 7px; background: #EAF2FF; border: 1px solid #A6BFE4; color: #244b87; font-weight: bold;">past participle</span> , <span style="padding: 5px 10px; border-radius: 7px; background: #F1EFE8; border: 1px solid #D3D1C7; color: #444441;">subject</span> + <span style="padding: 5px 10px; border-radius: 7px; background: #FFF4DD; border: 1px solid #E8C883; color: #805111; font-weight: bold;">would have</span> + <span style="padding: 5px 10px; border-radius: 7px; background: #EAF2FF; border: 1px solid #A6BFE4; color: #244b87; font-weight: bold;">past participle</span></p>
<p style="margin: 12px 0 0; font-family: Georgia,serif; font-size: 1.08rem; line-height: 1.9; color: #222c35;"><span style="color: #633d80; font-weight: bold; border-bottom: 3px solid #C8ABDF;">If</span> we <span style="color: #805111; font-weight: bold; border-bottom: 3px solid #E8C883;">had</span> <span style="color: #244b87; font-weight: bold; border-bottom: 3px solid #A6BFE4;">left</span> earlier, we <span style="color: #805111; font-weight: bold; border-bottom: 3px solid #E8C883;">would have</span> <span style="color: #244b87; font-weight: bold; border-bottom: 3px solid #A6BFE4;">caught</span> the bus.</p>
<p style="margin: 10px 0 0; font-size: 0.85rem; color: #5F5E5A;"><span style="color: #633d80;">■</span> linking word · <span style="color: #805111;">■</span> auxiliary · <span style="color: #244b87;">■</span> main verb form · <span style="color: #888780;">■</span> subject</p>
</div>
```
Only show the legend entries the formula uses. Chips must not break inside narrow boxes: use `display: inline-block; padding: 1px 7px; font-size: 0.9rem; border-radius: 6px;` on each chip, join multi-word chip text with non-breaking spaces (the HTML nbsp entity) so a chip never splits, as in ` ` (e.g. `used to`, `base form`), and put the formula line in `<p style="margin: 0 0 8px; line-height: 2;">`. When a grammar reference has several forms (e.g. used to / would / past simple), give each reference box its own short formula + coloured example, and put one shared legend under the grid; colour the "Negatives and questions" examples the same way. Use the same colour underlines when grammar forms are highlighted elsewhere in the lesson (e.g. bolded forms in sample answers may use the same colours).

**Details (answer key / sample / phrases)**
```html
<details style="margin: 14px 0 0; border: 1px solid #ACCAA6; border-radius: 8px; background: #fff; color: #263447;"><summary style="cursor: pointer; padding: 9px 13px; color: #315c3d; font-weight: bold;">Self-check</summary>
<div style="padding: 2px 13px 10px;">
<ul style="margin: 5px 0 0; padding-left: 1.25em;">
<li style="margin: 3px 0;">Did you use <strong>used to</strong> for an old state or habit?</li>
</ul>
</div>
</details>
```

## 4. Interactive parts (H5P)

Tasks 1, 2 (definitions part), 3, 5 and 7 (quiz) are H5P. The HTML only holds the shortcode; the H5P content is created separately. For each H5P task, also deliver the content ready to enter into H5P: items, correct answers, distractors and feedback/explanations, clearly labelled with the task number and suggested H5P type (Drag the Words, Fill in the Blanks, Single Choice Set / Multiple Choice, Question Set).

## 4c. Phrase cards = HTML slider (not H5P Dialog Cards)

Since 11.12.2026 phrase / vocabulary cards in new lessons are an HTML slider, not H5P Dialog Cards (Dialog Cards jump the page to themselves on load, load ~1.8 MB, and H5P strips their colours). Existing Dialog Cards in other courses stay as they are unless the teacher asks; in Keep Going B1/B2 they are already replaced.

- **Where:** inside the vocabulary task card, after the instruction and before that task's H5P exercise. Instruction wording: "…listen, say them aloud and open **Meaning** on each card." (never "turn the card").
- **Colours "ink + highlighter"** (same in every block; the block colour shows only in the card background around the slider and in the hint line): card white, border #D9DEE7, inline `color: #1F2A44`; counter chip #EEF1F6 / #1F2A44; phrase bold #1F2A44; example sentence Georgia italic #4A5468; the phrase inside the sentence bold #1F2A44 on yellow marker #FFE9A8; play button filled #1F2A44 with white icon; Meaning divider #EEF1F6. **No IPA.**
- **Audio:** one mp3 per card (Alice reads "phrase. … example"), uploaded to the Media Library, linked from `a.ef-play`. No `<audio>` players on cards.
- **Snippet 70 "EF: Phrase card slider"** (Code Snippets, front end) turns `a.ef-play` into a round play/pause button (one audio at a time; playing = colours swapped) and highlights the card in the middle of the slider (Chromium/Safari; elsewhere all cards look the same). Without it the link just opens the mp3. Never put `<style>` or `<script>` in the lesson.
- Each `*…*` part of the example becomes the marker `<strong>`; split phrases get two (e.g. *put* … *on the back burner*). Counter "N / total".

```html
<p style="margin: 4px 0 8px; color: #823E5D; font-size: 0.92rem;"><strong>Swipe</strong> or scroll sideways: one phrase at a time →</p>
<div class="ef-cards" style="display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 8px max(0px, calc((100% - min(82%, 440px)) / 2)) 16px; margin: 0 0 16px;">
<div class="ef-card" style="flex: 0 0 min(82%, 440px); scroll-snap-align: center; display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; padding: 16px 18px 12px; border: 1px solid #D9DEE7; border-radius: 16px; background: #fff; color: #1F2A44; box-shadow: 0 1px 4px rgba(38,52,71,0.06);"><span style="display: inline-block; padding: 2px 11px; border-radius: 999px; background: #EEF1F6; color: #1F2A44; font-size: 0.78rem; font-weight: bold; letter-spacing: 0.05em;">1 / 9</span><p style="margin: 12px 0 8px; color: #1F2A44; font-weight: bold; font-size: 1.32rem; line-height: 1.25;">get rusty</p><p style="margin: 0 0 16px; color: #4A5468; font-family: Georgia,serif; font-style: italic; font-size: 1.05rem; line-height: 1.6;">My piano playing has <strong style="color: #1F2A44; background: #FFE9A8; padding: 1px 4px; border-radius: 4px;">got really rusty</strong> since I moved flats.</p><a class="ef-play" href="https://englishfever.com/wp-content/uploads/…/kgb2-01_card-get-rusty.mp3" style="margin: auto 0 14px; padding: 6px 14px; border: 1px solid #1F2A44; border-radius: 999px; background-color: #1F2A44; color: #fff; font-weight: bold; text-decoration: none;">▶ Play</a><details style="width: 100%; border-top: 1px solid #EEF1F6; padding-top: 7px;"><summary style="cursor: pointer; color: #1F2A44; font-weight: bold;">Meaning</summary><p style="margin: 6px 0 4px; color: #263447;">become less good at something because you haven’t practised it</p><p style="margin: 0; color: #5F5E5A; font-size: 0.95rem;"><strong style="color: #1F2A44;">Similar:</strong> lose your touch, be out of practice</p></details></div>
<!-- one .ef-card per phrase -->
</div>
```
The hint line takes the dark colour of the task block it sits in (#823E5D in a pink block).

## 4a. Audio (ElevenLabs)

Audio is generated with the ElevenLabs connector (`creative_generate_speech`, model `eleven_v4`). Never ask for or read an API key.

- **Which texts get audio:** the story in task 2 and the article in task 7 by default; any dialogue or listening task the lesson includes. Ask the teacher if unsure.
- **Choosing the voice:** fit the voice to the text. Match the speaker's gender and rough age in the text; use one consistent accent per lesson (British or American, as the teacher prefers); choose voices with `creative_list_voices` filtered by `languages: ["en"]`, never from memory. Name the chosen voices in the reply.
- **Dialogues:** each character has their own voice, kept the same through the whole lesson. Generate one speech node per line, in script order, on one flow (`creative_create_flow` first), `generations_count: 1`. Then join the lines into one file.
- **Delivery tags:** `eleven_v4` accepts tags like `[surprised]`, `[laughs]`, `[jumping in]`, `[slowly]`, `[pause]`. Use them only where the line carries that emotion, and for pace at lower levels (see 1a). Tell the teacher which tags were added.
- **Cost:** generation spends ElevenLabs credits. Do not regenerate to retry; use `estimate_only` before long batches.
- **Files:** name them `<course-code>_<lesson-code>_<task>-<part>.mp3` (e.g. `B2-004_T7_article.mp3`), upload to the Media Library, and embed in the reading box below the image with `<audio controls preload="none" style="width: 100%; margin: 0 0 14px;" src="…"></audio>`.
- **Self-check:** words or pronunciation that depend on hearing the audio cannot be checked by Claude. Tell the teacher which files to listen to before the lesson goes live.

## 4b. Check before delivery

Check every lesson on the saved page (not only in the code) before reporting it as done. Text extraction does not show colours, so take screenshots for the visual checks.

1. **Grammar reference: screenshot every box.**
   - ✓ mark and its key words green #2E7D32 (bold + 2px underline); ✗ mark and its key words red #C62828. Never reuse the ✓ style for ✗ lines.
   - Formula chips and coloured examples keep their fixed colours (section 3).
   - Negatives and questions: the auxiliary amber, and *n't* / *not* as a separate pink negation span (*do* + *n't*, *have* + *n't*). The legend lists only the colours used.
2. **Text.** The intro and each instruction appear once (watch for duplicates after text replacement); no repeated sentences; tasks numbered in order; titles match the content; ✗ examples are really wrong, not another possible meaning; gap-fill and choice items have exactly one answer.
3. **Interactive parts on the live page.** Every `[h5p id]` loads (count the contents on the page) and shows no Reuse/Embed toolbar; every audio file returns 200 and has the planned length; AI forms show the right placeholders and one test answer gets feedback in the right format; chatbot and practice links match the level.
4. **Phrase cards (4c).** Screenshot the slider: the first card sits in the centre, colours are ink + highlighter (no pink, brown or blue text on the cards), the marker covers exactly the phrase in each example, no IPA; number of `.ef-card` = number of phrases = number of `a.ef-play`; every card mp3 returns 200; one click shows the pause icon, a second click stops it; the page does not jump on load; the instruction says "open **Meaning**", not "turn the card"; no `[h5p]` Dialog Cards left in the lesson.
5. **Code rules.** No `<style>` and no `<!-- wp:` comments in Tutor lesson content; Sources last; no ids, file names or codes left over from another lesson or level (except images reused on purpose).
6. **Report honestly.** Say which checks were done and which the teacher still has to do (listening to audio, checking video answers).

## 5. Output

When asked for a new lesson: confirm topic, level, audience and grammar point if not given; then deliver, ready to use:
(a) the full page HTML in the block order nav → h2 Vocabulary → tasks 1–3 → h2 Grammar → tasks 4–6 → h2 Reading → task 7 → h2 Speaking → task 8, using the building blocks above;
(b) the H5P tasks built on the site, with their real ids in the shortcodes (answer keys also kept in the reply), and the phrase cards as the HTML slider (4c), not H5P;
(c) the audio files and images, uploaded and embedded;
(d) the lesson saved in the pilot course for the teacher to review, after the checks in 4b, with a short list of what she should listen to or check by eye.
Before anything goes live, scramble matching items and option rows so they are not in answer order.
When asked for a single task, deliver just that `<section>` in the same markup.