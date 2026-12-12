# Blind check rep1212: flags for the judge

5 tasks, 2 readers.

## rep1212-002 · B1.2 · gap · b1-new-3.csv:72

Task: Who ___ to the cinema with last night? (you / go)
Key: {"kind": "gap", "accepted": [["did you go"]]}
- reader 1: another correct answer, not accepted: ['were you going (less natural)']
- reader 1: level: Plain past question; easy for B1.2.
- reader 2: another correct answer, not accepted: ['were you going (possible but less natural)']

## rep1212-003 · B1.1 · gap · b1-tenses-1.csv:53

Task: AI tools ___ better and better every month.
word_cards: got | were getting | are getting
Key: {"kind": "gap", "accepted": [["are getting"]]}
- reader 1: a wrong option that fits: got and were getting are correct English: no time marker anchors the sentence in the present ('AI tools got better every month' is a fine past statement). Only 'every month' hints at a general trend, so 'are getting' is the best, not the only, fit.
- reader 1: instruction: Nothing in the task says the situation is now; add a present anchor (e.g. 'these days', 'at the moment') if only the present continuous should be right.

## rep1212-004 · A2.2 · gap · compare-past-1.csv:23

Task: Your friends are here! When ___ they ___? (arrive)
Key: {"kind": "gap", "accepted": [["did"], ["arrive"]]}
- reader 1: instruction: The friends are already here, so only the past (did ... arrive) makes sense. A learner who sees '(arrive)' may first try future/present forms (are arriving, will arrive, do arrive); these are wrong only because of 'are here'. Clear enough but a mild trap; fine if intended.
- reader 2: instruction: Time reference is only implied by 'are here'; past tense is the only sensible reading.

