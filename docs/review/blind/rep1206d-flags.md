# Blind check rep1206d: flags for the judge

4 tasks, 2 readers.

## rep1206d-004 · A2.1 · text · gap-fill-a2-1.csv:10

Task: Say it another way in one sentence with *love*: Cooking is my favourite hobby.
Key: {"kind": "text", "accepted": [["I love cooking.", "I love to cook.", "I really love cooking.", "I really love to cook.", "I love cooking very much."]]}
- reader 1: another correct answer, not accepted: ['I love to cook. | I really love cooking. | I really love to cook. | I love cooking more than anything. | I love cooking more than any other hobby. | I love cooking the most. (less natural)']
- reader 1: sense: 'I love cooking' does not say quite the same as 'favourite hobby' (it does not say it is the top hobby); acceptable as a paraphrase, but longer versions like 'I love cooking more than any other hobby' should be accepted.
- reader 2: another correct answer, not accepted: ['I love to cook. / I really love cooking. / I love cooking more than anything. / I love cooking more than any other hobby. / I love cooking the most. / I love cooking most of all. / Cooking is what I love most. / I really love to cook.']
- reader 2: sense: Plain 'I love cooking.' does not fully keep 'favourite hobby' (most of all); if the key only takes 'I love cooking.', longer versions such as 'I love cooking more than anything.' should also be accepted.


## Judge note

rep1206d-004: both readers agree on the main answer; their extra answers that keep "favourite" (more than anything, more than any other hobby, most of all, the most) are added to the accepted list. Tasks 001-003: no flags; 002 uses typical learner errors (I was go, I did went) at the teacher's request (6 Dec report).
