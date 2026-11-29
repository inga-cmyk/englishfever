# Blind check flags-1129: flags for the judge

3 tasks, 2 readers.

## flags-1129-001 · B2.1 · write · built-in

Task: Write one sentence about a decision that changed your life: imagine you had not made it.
Key: {"kind": "write", "model": "If I hadn't joined that course, I wouldn't have met my best friend.", "must": ["The decision you did not make: *If I hadn't …*", "The result: *would have* + 3rd form (*I wouldn't have met …*), or *would* + verb for how things are now (*I wouldn't be working here now*)."]}
- reader 1: instruction: Mostly clear, but 'imagine you had not made it' half-hands the learner the 'had not' form (minor; acceptable for a write task). The instruction does not say 'If...' or which result form is expected, so the checker must accept would have + past participle AND would + infinitive / would be + -ing (mixed conditional), plus could/might, 'Had I not...', and 'If it hadn't been for...'. Yes, 'If I hadn't changed jobs, I wouldn't be living here now' is a fair, correct answer and must not be rejected. Risk: 'the app checks that some forms are used' — if it requires 'would have' only, correct mixed conditionals and inversions will be marked wrong. Also 'one sentence about a decision' is a bit vague: a learner could write 'I decided to move to Riga, and it changed my life' without any hypothetical; consider 'Write one sentence beginning with If... about what would be different if you hadn't made it'.
- reader 1: level: Fits B2.1 (third/mixed conditionals, free production). Not guessable without the grammar.
- reader 1: sense: Natural, adult and personal. Fine.
- reader 2: instruction: Clear and natural. 'imagine you had not made it' models the past perfect negative and so hints at the if-clause, but does not give the result form. A fair checker should accept: past result with would/could/might have + past participle; present result with would/could/might + base verb (mixed conditional, often with now/today/still); either clause order; full and contracted forms; 'Had I not ...' inversion; and a positive if-clause naming the alternative choice (If I had stayed ...). It should not demand the word 'not' literally, and should reject 'If I didn't move ...' / 'would moved' etc.
- reader 2: sense: Natural and adult. Slightly personal; learners who prefer privacy may invent a story, which is fine for open writing.

## flags-1129-002 · B1.2 · match · built-in

Task: Match each sentence with what it means.
left: The manager interviewed the student. | The manager was interviewed by the student. | Tom invited Kate to the party. | Tom was invited to the party by Kate.
right: The manager answered the questions. | Kate got the invitation. | Tom got the invitation. | The student answered the questions.
Key: {"kind": "match", "pairs": [["The manager interviewed the student.", "The student answered the questions."], ["The manager was interviewed by the student.", "The manager answered the questions."], ["Tom invited Kate to the party.", "Kate got the invitation."], ["Tom was invited to the party by Kate.", "Tom got the invitation."]]}
- reader 1: answer not accepted: The manager interviewed the student. = The student answered the questions. | The manager was interviewed by the student. = The manager answered the questions. | Tom invited Kate to the party. = Kate got the invitation. | Tom was invited to the party by Kate. = Tom got the invitation.
- reader 1: instruction: Clear. 'what it means' is slightly loose (the right side is a consequence rather than a paraphrase) but understandable.
- reader 1: level: Fits B1.2 (passive meaning / agent with by). Slightly easy because items come in minimal pairs: once one sentence of a pair is matched, the other is forced, so effectively only two decisions. Still requires understanding the passive, not guessable from vocabulary alone.
- reader 1: sense: Logical. 'The manager was interviewed by the student' is a bit unusual but plausible (e.g. a student project or school newspaper). Adult enough.
- reader 2: answer not accepted: The manager interviewed the student. = The student answered the questions. | The manager was interviewed by the student. = The manager answered the questions. | Tom invited Kate to the party. = Kate got the invitation. | Tom was invited to the party by Kate. = Tom got the invitation.
- reader 2: level: Fits B1.2 passive (agent vs. subject). Not guessable without the grammar, since each pair differs only by active/passive. Still fairly easy: once one item of a pair is solved the other follows by elimination, so effectively two decisions, not four.
- reader 2: sense: Natural. 'answered the questions' relies on the common-sense idea that the interviewer asks and the interviewee answers; that is logical. A student interviewing a manager is plausible (e.g. for a project).

## flags-1129-003 · B1.1 · order · b1-passives-1.csv:41

Task: Put the words in order.
word_cards: new | guests | were | about | plan | the | the | told
Key: {"kind": "order", "sentence": "the guests were told about the new plan", "also": ["were the guests told about the new plan"]}
- reader 1: another correct answer, not accepted: ['the new guests were told about the plan — fully correct and natural, uses all cards; must be accepted or the task changed. Question order: were the guests told about the new plan / were the new guests told about the plan — correct if no final punctuation is fixed (a question mark is not shown), less likely intended.']
- reader 1: instruction: Ambiguous: 'new' can go with 'guests' or 'plan', giving two correct statements. Fix by making the adjective fit only one noun (e.g. 'about the changes to the plan', or replace 'new' with a word that only fits one noun, or add a fixed capitalised first card 'The').
- reader 1: level: Fits B1.1 (past simple passive with 'told about'). Moderately easy; the passive order is guessable from 'were told' collocation, but acceptable.
- reader 1: sense: Natural and adult (event/hotel context). Fine.
- reader 2: another correct answer, not accepted: ["the new guests were told about the plan (correct English, uses all cards; 'new' can modify 'guests' as well as 'plan' - a checker must accept it). were the guests told about the new plan / were the new guests told about the plan (yes/no questions; grammatical, but no question mark is shown, so arguably acceptable only if the app ignores punctuation)."]
- reader 2: instruction: Ambiguous because of the free adjective 'new': two statement orders are correct. Fix by removing the ambiguity (e.g. replace 'new' with a word that only fits 'plan', or add a context sentence such as 'The plan changed.'), or accept both.
- reader 2: level: Passive with 'tell somebody about' fits B1.1. Eight cards, one clause: suits A2-B1 length.
- reader 2: sense: Natural and logical.

