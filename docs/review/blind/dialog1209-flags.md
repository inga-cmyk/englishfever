# Blind check dialog1209: flags for the judge

5 tasks, 2 readers.

## dialog1209-001 · A2.2 · mcq · dialog-sample-1.csv:2

Task: Choose the best reply.
options: Yes, I've been there two years ago. | Yes, I've gone there two years ago. | Yes, I go there two years ago. | Yes, I went there two years ago.
Key: {"kind": "mcq", "correct": "Yes, I went there two years ago.", "wrong": ["Yes, I've been there two years ago.", "Yes, I've gone there two years ago.", "Yes, I go there two years ago."]}
- reader 1: sense: Natural dialogue. Option 1 (I've been ... two years ago) is a believable learner mistake.

## dialog1209-002 · A2.2 · order · dialog-sample-1.csv:3

Task: Put the words in order.
word_cards: didn't | i | haven't | them | already | no | yet | watered
Key: {"kind": "order", "sentence": "no i haven't watered them yet", "also": []}
- reader 1: another correct answer, not accepted: [["i haven't watered them yet no"]]
- reader 1: instruction: Cards almost give the sentence away (only copying and picking out didn't/already); fairly easy but acceptable for A2.2. 'already' is a distractor that gives odd 'I haven't already watered them'.
- reader 1: sense: Dialogue natural.
- reader 2: another correct answer, not accepted: [["no i haven't yet watered them"]]
- reader 2: instruction: Cards give the reply away fairly directly (no / haven't / yet); extra cards didn't and already are easy to discard. 'no' lower-case and no punctuation: unclear if comma is needed.
- reader 2: sense: Natural dialogue. 'haven't yet watered' is correct but formal.

## dialog1209-003 · A2.2 · gap · dialog-sample-1.csv:4

Task: Complete the reply: Yes! Tofu ___ a vase off the table. He ___ three vases this month! (knock / break)
Key: {"kind": "gap", "accepted": [["knocked"], ["has broken", "'s broken"]]}
- reader 1: instruction: Reply starts with 'Yes!' which is slightly odd for 'Did you hear that noise?' but fine.
- reader 1: sense: Natural and fun.
- reader 2: another correct answer, not accepted: [['knocked', 'broke']]
- reader 2: instruction: 'He broke three vases this month' is grammatical (esp. American) but less natural; learners may type it and lose a point.
- reader 2: sense: Reply 'Yes! Tofu knocked a vase...' is natural.

## dialog1209-004 · A2.2 · gap · dialog-sample-1.csv:5

Task: Complete the sentences about Lia: She ___ to Paris last week. She ___ there three times this year. She usually ___ there for work.
word_cards: goes | was going | 's been | went
Key: {"kind": "gap", "accepted": [["went"], ["'s been"], ["goes"]]}
- reader 1: a wrong option that fits: was going fits gap 1 ('She was going to Paris last week' is possible, less natural than went). In gap 2 'went there three times this year' is acceptable in American English but less natural; only worked if cards may be reused or order swapped.
- reader 1: instruction: Task is third-person sentences about Lia, but Lia is the one speaking: the learner would say 'you/I', not 'she'. Not a reply to Lia. Card "'s been" with apostrophe is awkward to drop after 'She'.
- reader 1: sense: Dialogue does not feel natural: nobody talks about Lia to Lia; Lia's line ('Paris again!') also does not link to 'last week' / 'usually for work'. 'was going' is a weak distractor.
- reader 2: a wrong option that fits: was going (gap 1) and went (gap 3: 'She usually went there for work') are grammatical; weak, not natural with the context.
- reader 2: instruction: One extra card (was going) is a near-trap; 'She usually went there' is correct past habit.
- reader 2: sense: Dialogue not natural: Lia speaks to the learner, but the reply talks about her in third person ('Complete the sentences about Lia'); the learner would say 'You'. Not really a reply.

## dialog1209-005 · A2.2 · mcq · dialog-sample-1.csv:6

Task: Choose the correct option: I ___ you at eight o'clock!
options: have fed | fed | feed | feeded
Key: {"kind": "mcq", "correct": "fed", "wrong": ["have fed", "feed", "feeded"]}
- reader 1: sense: Natural and funny; 'haven't eaten for TEN minutes' is a bit odd (exaggerated cat humour) but fine. 'feeded' is a believable mistake.
- reader 2: a wrong option that fits: feed (habit 'I feed you at eight o'clock') is grammatical but does not answer 'When did you last feed me?'
- reader 2: sense: Natural and funny; 'TEN' capitalised is fine.

