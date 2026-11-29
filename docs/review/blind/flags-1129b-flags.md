# Blind check flags-1129b: flags for the judge

2 tasks, 2 readers.

## flags-1129b-001 · B2.1 · write · built-in

Task: Write one sentence about a decision that changed your life: imagine you had not made it.
Key: {"kind": "write", "model": "If I hadn't joined that course, I wouldn't have met my best friend.", "must": ["The decision you did not make: *If I hadn't …* (or *If I had …* and the other choice)", "The result: *would have* + 3rd form (*I wouldn't have met …*), or *would* + verb for how things are now (*I wouldn't be working here now*)."]}
- reader 1: instruction: 'imagine you had not made it' is understandable, but it gives away part of the form (past perfect negative). It also reads a bit oddly as one sentence joined with a colon. Better: 'Write one sentence about a decision that changed your life. What would have been different if you had not made it?' (this still shows the form) or 'Imagine you had made a different choice.' The instruction does not say which forms the app checks, so a correct mixed conditional could be marked wrong.
- reader 2: instruction: The note says the app checks that 'some forms are used' but the learner is not told which ones. If the check requires 'would have + past participle', it would wrongly reject correct mixed-conditional answers (would + base verb for a present result), inversion without 'if', and could/might have. The instruction does not name the structure, so learners have to guess the target from 'imagine you had not made it'. That phrase hints at the form without giving it away, which is fine. The colon join is slightly awkward: 'Imagine you had not made it and say what would have happened' would be clearer.
- reader 2: sense: Natural adult prompt. Some learners may find it personal or have no single life-changing decision, but it works as a writing task.

## flags-1129b-002 · B1.1 · order · b1-passives-1.csv:41

Task: Put the words in order.
word_cards: told | about | were | the | delay | guests | the
Key: {"kind": "order", "sentence": "the guests were told about the delay", "also": ["were the guests told about the delay"]}
- reader 1: another correct answer, not accepted: ["'were the guests told about the delay' (a yes/no question) is grammatical if there is no punctuation card or capital letter to rule it out. Nothing else works: 'the delay were told about the guests' is wrong (agreement, and it makes no sense)."]
- reader 1: level: The passive with 'tell' fits B1. At 7 words it is shorter than usual for B1 (10-16 words), but that is acceptable.
- reader 2: level: Short (7 words) and easy for B1.1, but the passive 'were told about' fits the level.

