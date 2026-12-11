# Blind check hg1211c: flags for the judge

28 tasks, 2 readers.

## hg1211c-001 · A2.1 · mcq · have-got-1.csv:11

Task: Choose the correct question.
options: Have you a car? | Do you have got a car? | Are you having a car? | Do you have a car?
Key: {"kind": "mcq", "correct": "Do you have a car?", "wrong": ["Have you a car?", "Do you have got a car?", "Are you having a car?"]}
- reader 1: a wrong option that fits: Have you a car? is correct British English, though dated
- reader 2: a wrong option that fits: Have you a car? is correct British English (formal, old-fashioned, less natural); a second option that fits

## hg1211c-009 · A2.1 · mcq · have-got-1.csv:19

Task: Which question is NOT correct?
options: Have your parents got a garden? | Do we have any milk? | Does Tom have a laptop? | Has your sister a car?
Key: {"kind": "mcq", "correct": "Has your sister a car?", "wrong": ["Does Tom have a laptop?", "Have your parents got a garden?", "Do we have any milk?"]}
- reader 1: a wrong option that fits: Has your sister a car? is correct in formal/old British English; the 'not correct' choice is only 'less natural'
- reader 1: instruction: 'NOT correct' is doubtful because the odd one out is only dated/formal, not wrong
- reader 2: a wrong option that fits: Has your sister a car? is correct formal British English (less natural), so the NOT-correct question is arguable; all four are grammatical in British English
- reader 2: instruction: 'NOT correct' is doubtful because Has your sister a car? is old-fashioned but correct, a learner may not know which to pick

## hg1211c-011 · A2.1 · gap · have-got-1.csv:21

Task: Sorry, I ___ any money with me. (not / have got)
Key: {"kind": "gap", "accepted": [["haven't got", "have not got"]]}
- reader 2: instruction: the bracket (not / have got) gives the form away; don't have is also correct but the bracket excludes it

## hg1211c-013 · A2.2 · order · have-got-1.csv:23

Task: Put the words in order to make a question.
word_cards: have | a | your | girlfriend | does | brother
Key: {"kind": "order", "sentence": "does your brother have a girlfriend", "also": []}
- reader 1: another correct answer, not accepted: ['Does your girlfriend have a brother?']
- reader 1: instruction: Two sensible sentences are possible; the instruction does not choose between them
- reader 2: another correct answer, not accepted: ['Does your girlfriend have a brother?']
- reader 2: instruction: two sensible orders (brother/girlfriend can swap); both are correct English

## hg1211c-014 · A2.2 · mcq · have-got-1.csv:24

Task: Choose the correct reply: 'Have you got a minute?'
options: Yes, I have. | Yes, I am. | Yes, I do.
Key: {"kind": "mcq", "correct": "Yes, I have.", "wrong": ["Yes, I do.", "Yes, I am."]}
- reader 1: a wrong option that fits: Yes, I do. fits (have a minute = have)
- reader 2: a wrong option that fits: Yes, I do. is commonly said as a reply to Have you got a minute? (natural), a borderline fit
- reader 2: sense: Yes, I do. is a natural reply here, so the distractor is arguable

## hg1211c-025 · A2.2 · order · have-past-1.csv:10

Task: Put the words in order to make a question.
word_cards: at | have | you | the | time | did | good | a | party
Key: {"kind": "order", "sentence": "did you have a good time at the party", "also": []}
- reader 2: instruction: 9 cards: the learner needs to guess the meaning; 'good time' is the phrase to build

## hg1211c-026 · A2.2 · mcq · have-past-1.csv:11

Task: Choose the correct reply: 'Did you have a nice holiday?'
options: Yes, we have. | Yes, we did. | Yes, we had.
Key: {"kind": "mcq", "correct": "Yes, we did.", "wrong": ["Yes, we had.", "Yes, we have."]}
- reader 1: a wrong option that fits: Yes, we had. is possible as a reply

## hg1211c-028 · A2.2 · gap · have-past-1.csv:13

Task: I ___ lunch today because I ___ time. (not / have / not / have)
Key: {"kind": "gap", "accepted": [["didn't have", "did not have"], ["didn't have", "did not have"]]}
- reader 1: another correct answer, not accepted: ["haven't had", "haven't had"]
- reader 1: instruction: Cue 'not / have' could also fit present perfect (haven't had), 'today' allows it
- reader 2: another correct answer, not accepted: [["haven't had", "haven't had"], ["don't have", "don't have"], ['am not having', "don't have"]]
- reader 2: instruction: no clear time/tense signal: 'today' allows present perfect (haven't had) and present (don't have) as well as past; it is unclear which tense is wanted
- reader 2: level: two gaps with ambiguous tense at A2.2

