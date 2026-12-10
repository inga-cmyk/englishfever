# Blind check cmpppc1210b: flags for the judge

13 tasks, 2 readers.

## cmpppc1210b-002 · B1.1 · gap · cmp-ppc-1.csv:3

Task: She ___ three emails so far this morning. (write)
Key: {"kind": "gap", "accepted": [["'s written", "has written"]]}
- reader 1: another correct answer, not accepted: ['has been writing (less natural with a number)']

## cmpppc1210b-004 · B1.1 · mcq · cmp-ppc-1.csv:5

Task: Choose the correct option: You're out of breath. ___?
options: Are you running | Have you been running | Have you ran
Key: {"kind": "mcq", "correct": "Have you been running", "wrong": ["Are you running", "Have you ran"]}
- reader 1: a wrong option that fits: 'Are you running' is grammatical English, but odd as a question to someone already out of breath; marginal
- reader 2: a wrong option that fits: 'Are you running' is grammatical, though odd after 'out of breath' (weak distractor).

## cmpppc1210b-005 · B1.1 · gap · cmp-ppc-1.csv:6

Task: We ___ the house for three weeks, and we ___ two rooms so far. (paint / paint)
Key: {"kind": "gap", "accepted": [["'ve been painting", "have been painting", "'ve painted", "have painted"], ["'ve painted", "have painted"]]}
- reader 1: another correct answer, not accepted: [['have been painting', 'have been painting']]

## cmpppc1210b-006 · B1.1 · mcq · cmp-ppc-1.csv:7

Task: Choose the correct option: How many cups of coffee ___ today?
options: are you having | do you have | have you had
Key: {"kind": "mcq", "correct": "have you had", "wrong": ["are you having", "do you have"]}
- reader 1: a wrong option that fits: 'do you have' (habitual/daily limit) and 'are you having' (planned) are possible but strained here; marginal

## cmpppc1210b-008 · B1.1 · order · cmp-ppc-1.csv:9

Task: Put the words in order.
word_cards: an | for | been | for | waiting | i've | hour | you
Key: {"kind": "order", "sentence": "i've been waiting for you for an hour", "also": ["i've been waiting for an hour for you"]}
- reader 1: another correct answer, not accepted: ["for an hour i've been waiting for you (cards are all lowercase, so possible)"]
- reader 2: instruction: No capital letter or full stop shown; 'for' twice makes two orders possible.

## cmpppc1210b-009 · B1.2 · gap · cmp-ppc-1.csv:10

Task: Sorry I'm late. Have you ___ long? (wait)
Key: {"kind": "gap", "accepted": [["been waiting", "waited"]]}
- reader 1: instruction: Gap needs two words (been waiting) while the hint is only (wait); learner may not know how many words to type

## cmpppc1210b-011 · B1.2 · gap · cmp-ppc-1.csv:12

Task: I ___ this book for a week, but I ___ it yet. (read / not finish)
Key: {"kind": "gap", "accepted": [["'ve been reading", "have been reading"], ["haven't finished", "have not finished"]]}
- reader 1: another correct answer, not accepted: [['have read', "haven't finished (less natural, 'for a week' suggests continuous)"]]
- reader 2: another correct answer, not accepted: [['have read', "haven't finished"]]

## cmpppc1210b-012 · B1.2 · gap · cmp-ppc-1.csv:13

Task: How long ___ you ___ each other? (know)
Key: {"kind": "gap", "accepted": [["have"], ["known"]]}
- reader 1: instruction: Hint (know) gives only the base verb; the auxiliary 'have' is left to the learner, fine

