# Handoff · 2026-12-10 · Keep Going (B1) course

Older B1 handoff (copied from the claude.ai project "Materials Designer"). Several points are superseded:
see `KeepGoing_B1_update_2026-12-12.md` and the blueprint (§2a daily parts, §6 rules). Superseded items are marked ⚠.

## Course
- **B1 · Keep Going** (was "Keep Going: English for Learning That Lasts (B1)"), Tutor LMS course id **11643**, published. Slug b1-keep-going. Cover media 11706.
- Follow-up to the teacher's A2/B1 English for Public Administration group (course 5885); also a trial course for new clients. Never refer to a previous course or call grammar "revision".
- Units: 1 Why we stop · 2 Habits that stick · 3 Speak up · 4 You're not alone. Topic ids 11646, 11651, 11656, 11661.
- ⚠ Drip is now "days after enrollment", one part a day (not the Tue/Fri dates of 10.12).
- L3 "Not lazy, just stuck" should use TED-Ed "Why you procrastinate even when it feels bad" (FWTNMzK9vG4), clips 0:07–1:08 and 3:14–3:48 (opt. 4:18–5:12); pre-teach put off, deadline, avoid, fear of failure, high standards, self-compassion.

## Content rules learned from the teacher
- ⚠ Phrase cards are the HTML slider (blueprint §6), not H5P Dialog Cards; no IPA.
- Video tasks: start at the practical part (`?start=`), say so; "Before you watch: key words" box (2-column grid); "While you watch" open questions, each with its own `<details>` Answer; last question personal. Read the transcript first.
- Several audio players → 2-column grid, speaker name above each.
- Characters are fluent English speakers who learn another language (L1 Laura Italian, Tom Spanish, Ilona French; L2 Kate Japanese, Mark German).
- "Phrases to help you": phrases only, mirroring each question's verb and tense, labelled per question.
- Texts concrete; gap-fill/choice items have exactly one answer.
- Grammar examples ✓ green / ✗ red, key grammar bold + underlined.
- "Want more practice?" link to practice.englishfever.com/#/topic/<id>, one combined topic when it exists (L1 cmp_pres). A2/B1 ids: present_simple, present_continuous, cmp_pres, past_simple, past_continuous, cmp_ps_pc, present_perfect, cmp_pp_ps, present_perfect_continuous, past_perfect, used_to, future, narrative, modal_verbs, more_modals, comparison, cond_zero, cond_first, cond_second, active_passive, present_simple_passive, past_simple_passive, subject_object_q, aux_verbs, question_tags, adj_ed_ing, verb_patterns, conj_basic, conj_linkers, relative_clauses, time_clauses, articles, quantity, adverbs, dep_prepositions, prep_time_place. B2+: narrative_b2, cond_third, cond_mixed, rep_statements.
- Course images abstract, no people; lesson images realistic.

## Lessons built (before the split into parts)
- L1 (now L1.1/1.2/1.3 = 11647/11966/11967): H5P 988 listening, 987 DragText, 989 grammar (multi), 990 reading quiz; AI forms 11693 (T1), 11694 (T8); audio kg-01_t2_*.mp3 (2-column grid), kg-01_t6_article.mp3, kg-01_card-*.mp3; bonus TED-Ed f2O6mQkFiiw from 2:24.
- L2 (now 11648/11968/11969): dialogue Kate (Sinéad) + Mark (Alex) kg-02_t2_dialogue.mp3 (61 s); article (Bella) kg-02_t6_article.mp3 – Cross (1981), Stothart et al. (2015), Buehler et al. (1994). H5P 991 listening, 992 vocab, 993 grammar, 994 reading; AI forms 11711 (T1), 11712 (T8).

## How to build (pipeline)
- No `<style>` or `<!-- wp:html -->` in lesson content. Save lesson content with WP REST `POST /wp-json/wp/v2/lesson/<id>` {content} (logged-in admin, X-WP-Nonce = wpApiSettings.nonce).
- ElevenLabs voices: Alice Xb7hH8MSUJpSbSDYk0k2 (Br F, phrase cards), Will bIHbv24MWmeRgasZH58o (dictations), Liz O0CDqrWxjeZupgw0otAz, Daniel onwK4e9ZLuTAKqWW03F9, Sinéad HHgUYJWWgtxj4ev19y6l, Alex TonJjI2ABXujoNqNOVYC, Bella hpp4J3VqNfWAUOO0d1Us. Model eleven_v4, one take.
- Snippet "EF: Save ElevenLabs files to Media Library": POST /wp-json/ef/v1/sideload {url, filename, title, alt} (signed URLs expire ~2 h).
- Dialogues: one speech node per line → sideload → strip ID3 + first Xing/Info frame, concatenate in the browser → POST /wp-json/wp/v2/media → delete temp files.
- AI Engine forms via REST wp/v2/mwai_form (marker `[[EF-FORM:CODE]]`, answers between `<<<ANSWERS … ANSWERS>>>`, "Rules for corrections", temperature 0.1).
- H5P create/edit: POST to /wp-admin/admin.php?page=h5p_new (absolute URL; `&id=N` to edit) with the edit form's inputs + action=create, library, parameters JSON {params, metadata}. External audio URLs work as `path`.
- Tutor ajax (with `_tutorobject._tutor_nonce`): tutor_save_lesson (⚠ strips inline styles from content – restore the content by REST afterwards), tutor_quiz_builder_save, tutor_update_course_content_order, tutor_course_contents.
