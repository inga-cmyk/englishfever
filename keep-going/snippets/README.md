# Code Snippets used by Keep Going (WordPress plugin "Code Snippets", scope: front-end, active)

Copies of the code as saved on englishfever.com on 12.12.2026. The site is the source of truth:
read the live code with `GET /wp-json/code-snippets/v1/snippets/<id>` (logged-in admin, X-WP-Nonce = wpApiSettings.nonce) before changing anything.

| Id | Name | What it does | Lesson markup |
|---|---|---|---|
| 70 | EF: Phrase card slider | Round play/pause button for `a.ef-play` (one audio at a time), centre-card highlight in `.ef-cards`, and under each card Listen / Say it (records in the browser, max 20 s, nothing saved) / You (plays the learner's recording) | `<div class="ef-cards">` + `<div class="ef-card">` … `<a class="ef-play" href="…mp3">▶ Play</a>` |
| 71 | EF: Simple audio recorder | CSS only: hides the editing tools of the "Audio Editor & Recorder" plugin inside `.ef-rec` | `<div class="ef-rec">[audio-editor hide-draft-btn="true" button-text="Send to my teacher"]</div>` |
| 73 | EF: Dictation | HTML dictation: Listen / Slower (0.7×), word counter, per-sentence Check / Show answer, learner's words green/red, ___ for missing words, Check all / Start again | `<div class="ef-dict">` + `<div class="ef-dict-item" data-text="Sentence." data-audio="…mp3">` per sentence |

Other existing snippets the lessons rely on (not copied here): 18 "EF: Lesson layout + templates", 23 "EF: [ef_html]…", "EF: Lesson styles for AI forms", "EF: Save ElevenLabs files to Media Library" (POST /wp-json/ef/v1/sideload), "EF: Save AI form answers (Student answers)".
Never put `<style>`/`<script>` into lesson content; all lesson styles are inline.
