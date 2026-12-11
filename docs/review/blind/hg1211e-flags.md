# Blind check hg1211e: flags for the judge

7 tasks, 2 readers.

## hg1211e-004 · A2.1 · mcq · have-got-1.csv:28

Task: Choose the correct question.
options: Does he have a car? | Has he a car? | Does he has a car? | Is he having a car?
Key: {"kind": "mcq", "correct": "Does he have a car?", "wrong": ["Has he a car?", "Does he has a car?", "Is he having a car?"]}
- reader 1: a wrong option that fits: 'Has he a car?' is also correct English (formal, mostly British, old-fashioned).
- reader 2: a wrong option that fits: 'Has he a car?' is correct, though old-fashioned and mainly British; a less natural but not wrong option.

## hg1211e-006 · A2.2 · gap · have-got-1.csv:30

Task: A: ___ she ___ a car? (have got) B: No, she ___.
Key: {"kind": "gap", "accepted": [["Has"], ["got"], ["hasn't", "has not"]]}
- reader 1: another correct answer, not accepted: ["hasn't = has not"]
- reader 1: instruction: The bracket '(have got)' names the form, so it gives the answer away; only a small hint, but it only needs copying.
- reader 2: another correct answer, not accepted: ["has not instead of hasn't"]
- reader 2: instruction: The hint '(have got)' tells the learner the form; copying it is enough.

## hg1211e-007 · A2.2 · gap · have-got-1.csv:31

Task: A: ___ he ___ any children? (have) B: Yes, he ___. Two boys.
Key: {"kind": "gap", "accepted": [["Does"], ["have"], ["does"]]}
- reader 1: another correct answer, not accepted: ["Has / got / has (Has he got any children? Yes, he has.) - correct English, but the bracket '(have)' points to 'Does he have'; 'Has he any' is also possible but less natural."]
- reader 1: instruction: The bracket '(have)' is ambiguous: it allows both 'Does he have' and 'Has he got'.
- reader 2: another correct answer, not accepted: ["Has / got / has also fits ('Has he got any children?' 'Yes, he has.'), since '(have)' does not exclude 'have got'."]
- reader 2: instruction: '(have)' does not decide between 'have' and 'have got'; unclear what to do.

