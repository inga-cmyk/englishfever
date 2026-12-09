# Blind check dialog1209b: flags for the judge

3 tasks, 2 readers.

## dialog1209b-001 · A2.2 · order · dialog-sample-1.csv:3

Task: Put the words in order.
word_cards: watered | them | haven't | yet | no | already | didn't | i
Key: {"kind": "order", "sentence": "no i haven't watered them yet", "also": ["no i haven't yet watered them", "i haven't watered them yet no"]}
- reader 1: another correct answer, not accepted: ["i haven't watered them yet", "i haven't yet watered them"]
- reader 1: instruction: Instruction is bare; fine given the question. 'no' is optional, so answer without it is also correct; 'already' and 'didn't' are clear distractors.
- reader 2: another correct answer, not accepted: ["i haven't watered them yet", "i haven't yet watered them", "no i haven't watered them", 'i already watered them', 'no i already watered them']
- reader 2: a wrong option that fits: already (i already watered them) fits as a different answer (yes-meaning); 'no' is optional
- reader 2: instruction: Cards have no capital or comma, so 'no' is optional and several orders work. The two distractors (didn't, already) are weak: 'already' gives a valid 'I already watered them', which contradicts 'no'. No instruction on whether the answer is yes or no.
- reader 2: sense: Natural dialogue. 'No' + 'already' mix is unnatural, but 'I already watered them' is a correct alternative, so the task has two valid meanings.

## dialog1209b-002 · A2.2 · gap · dialog-sample-1.csv:4

Task: Complete the reply: Yes! Tofu ___ a vase off the table. He ___ three vases this month! (knock / break)
Key: {"kind": "gap", "accepted": [["knocked"], ["has broken", "'s broken", "broke"]]}
- reader 1: another correct answer, not accepted: [['has knocked', 'has broken']]
- reader 1: instruction: No time marker in the first sentence of the reply: 'has knocked' is possible (less natural after 'last night'); 'broke' for 'this month' is possible in American English / less natural. Verbs given in base form in brackets, in the wrong order of need is fine.
- reader 1: sense: Unclear who Tofu is (whose pet?); a learner replying to Mrs Pickle's question about a noise would not obviously know. Reply 'Yes!' followed by a cheerful story is slightly odd.
- reader 2: instruction: Tense not given, which is fine. 'He' is unclear after 'Tofu' (a cat? a person?), though it works. 'broke' is possible if the speaker treats the month as past, but less natural with 'this month'.
- reader 2: level: Irregular past participle 'broken' and the past/perfect contrast are fine for A2.2.
- reader 2: sense: Natural. The first sentence answers 'last night' well; 'three vases this month' is a bit odd as a reply to a question about noise but fine.

## dialog1209b-003 · A2.2 · gap · dialog-sample-1.csv:5

Task: Complete the reply: Again? You ___ there last week! You ___ there three times this year. Do you ___ there for work?
word_cards: went | 've been | go | goes
Key: {"kind": "gap", "accepted": [["went"], ["'ve been"], ["go"]]}
- reader 2: a wrong option that fits: 'went' could fill gap 2 ('You went there three times this year') but each card is used once, so only if the learner reuses it; 'goes' does not fit anywhere.
- reader 2: instruction: 'You ___ there last week' with 'last week' makes 'went' easy; fine. 'Do you ___' needs 'go' only; 'goes' is a trivially wrong distractor (wrong person after Do you).
- reader 2: sense: Natural dialogue. 'You've been there three times this year' is good. 'Do you go there for work?' is natural.

