# Blind check drillmore1b: flags for the judge

21 tasks, 2 readers.

## drillmore1b-002 · B1.1 · gap · drill-more-1.csv:4

Task: We can't come to your party on Friday. We ___ (fly) to Spain that morning. The flight is at seven.
Key: {"kind": "gap", "accepted": [["are flying", "'re flying", "are going to fly", "'re going to fly", "will be flying", "'ll be flying"]]}
- reader 1: another correct answer, not accepted: ["'re flying; are going to fly; will be flying"]
- reader 2: another correct answer, not accepted: ["'re flying; are going to fly; will be flying (less natural)"]
- reader 2: instruction: No form named, so going to / will be flying also fit

## drillmore1b-005 · B1.1 · gap · drill-more-1.csv:9

Task: My aunt ___ (teach) at our school from 2010 to 2016. Now she is retired.
Key: {"kind": "gap", "accepted": [["taught", "was teaching"]]}
- reader 2: another correct answer, not accepted: ['was teaching; had taught (unlikely)']
- reader 2: instruction: Was teaching also fits

## drillmore1b-006 · B1.1 · text · drill-more-1.csv:13

Task: Correct the mistake: I know my neighbour since we were children.
Key: {"kind": "text", "accepted": [["I have known my neighbour since we were children.", "I've known my neighbour since we were children."]]}
- reader 1: another correct answer, not accepted: ["I've known my neighbour since we were children.; I have known my neighbour for years/since childhood (changes sentence)"]
- reader 2: another correct answer, not accepted: ["I've known my neighbour since we were children.; I have known my neighbour for years (changes meaning)"]

## drillmore1b-007 · B1.1 · text · drill-more-1.csv:14

Task: Correct the mistake: My sister will can drive next year.
Key: {"kind": "text", "accepted": [["My sister will be able to drive next year.", "My sister'll be able to drive next year.", "Next year my sister will be able to drive.", "My sister is going to be able to drive next year.", "My sister's going to be able to drive next year.", "Next year my sister'll be able to drive.", "Next year my sister is going to be able to drive.", "Next year my sister's going to be able to drive."]]}
- reader 1: another correct answer, not accepted: ['My sister can drive next year. (changes tense/meaning)']
- reader 2: another correct answer, not accepted: ['My sister can drive next year. (drops will, meaning slightly changes); My sister is going to be able to drive next year.']
- reader 2: instruction: Does not say what to change; several corrections possible

## drillmore1b-009 · B2.1 · mcq · drill-more-1.csv:17

Task: Choose the correct option: When I came home, the kitchen smelled of smoke, but nobody was there. My son ___ pancakes and then gone out with his friends.
options: was making | has been making | had been making
Key: {"kind": "mcq", "correct": "had been making", "wrong": ["was making", "has been making"]}
- reader 1: sense: was making is wrong only because of 'and then gone out'; has been making is wrong (past context)
- reader 2: sense: 'had been making pancakes and then gone out' is slightly awkward (continuous then completed action in the same sequence)

## drillmore1b-010 · B2.1 · gap · drill-more-1.csv:19

Task: When I saw Kate, she was smiling, but her eyes were red. She ___ (cry).
Key: {"kind": "gap", "accepted": [["had been crying", "'d been crying", "had cried", "'d cried"]]}
- reader 1: another correct answer, not accepted: ['had cried; was crying (less fitting)']
- reader 2: another correct answer, not accepted: ["'d been crying; had cried (less natural)"]

## drillmore1b-011 · B2.1 · gap · drill-more-1.csv:20

Task: By the time the taxi came, we ___ (stand) in the rain for half an hour.
Key: {"kind": "gap", "accepted": [["had been standing", "'d been standing", "had stood", "'d stood"]]}
- reader 1: another correct answer, not accepted: ['had stood (less natural)']
- reader 2: another correct answer, not accepted: ["'d been standing; had stood (less natural)"]

## drillmore1b-012 · B2.1 · mcq · drill-more-1.csv:22

Task: Choose the correct option: By lunchtime, Ben ___ three cups of coffee, so he felt a bit nervous.
options: had drunk | was drinking | had been drinking
Key: {"kind": "mcq", "correct": "had drunk", "wrong": ["had been drinking", "was drinking"]}
- reader 1: a wrong option that fits: had been drinking
- reader 2: a wrong option that fits: had been drinking (possible but odd with a count of three cups)

## drillmore1b-013 · B2.1 · order · drill-more-1.csv:24

Task: Put the words in order.
word_cards: been | so | she | had | very | studying | was | night | she | all | tired
Key: {"kind": "order", "sentence": "she had been studying all night so she was very tired", "also": []}
- reader 1: sense: Learners could also place 'she' differently, but only one sentence uses all cards.
- reader 2: another correct answer, not accepted: ['She had been studying all night, so she was very tired; All night she had been studying so she was very tired; She was very tired so she had been studying all night (grammatical but illogical)']

## drillmore1b-014 · A2.1 · gap · drill-more-1.csv:35

Task: Complete with the correct form of the verb: Nobody in our office ___ (smoke) these days.
Key: {"kind": "gap", "accepted": [["smokes"]]}
- reader 1: another correct answer, not accepted: ['is smoking (less natural)']
- reader 2: another correct answer, not accepted: ['is smoking (unlikely)']

## drillmore1b-016 · A2.2 · gap · drill-more-1.csv:39

Task: ___ Peter ___ (work) right now? His car isn't here.
Key: {"kind": "gap", "accepted": [["Is"], ["working"]]}
- reader 1: answer not accepted: Is Peter working
- reader 1: another correct answer, not accepted: ['Is Peter working?']
- reader 2: instruction: Does not say one word in each gap
- the readers disagree

## drillmore1b-018 · A2.2 · gap · drill-more-1.csv:43

Task: I ___ (see) the doctor at ten tomorrow. I've got an appointment.
Key: {"kind": "gap", "accepted": [["am seeing", "'m seeing", "am going to see", "'m going to see"]]}
- reader 1: another correct answer, not accepted: ["'m seeing; am going to see; will be seeing"]
- reader 2: another correct answer, not accepted: ["'m seeing; am going to see; will be seeing"]
- reader 2: instruction: No form named, going to also fits

## drillmore1b-020 · A2.2 · text · drill-more-1.csv:50

Task: Join the sentences with when: I was having breakfast. The postman came.
Key: {"kind": "text", "accepted": [["I was having breakfast when the postman came.", "When the postman came, I was having breakfast.", "When the postman came I was having breakfast.", "When I was having breakfast, the postman came.", "When I was having breakfast the postman came.", "The postman came when I was having breakfast.", "the postman came when I was having breakfast."]]}
- reader 1: another correct answer, not accepted: ['When I was having breakfast, the postman came.; The postman came when I was having breakfast.']
- reader 2: another correct answer, not accepted: ['When I was having breakfast, the postman came.; The postman came when I was having breakfast.; When the postman came, I was having breakfast.']

## drillmore1b-021 · A2.2 · order · drill-more-1.csv:51

Task: Put the words in order.
word_cards: to | were | snow | driving | when | started | home | we | it
Key: {"kind": "order", "sentence": "we were driving home when it started to snow", "also": ["when it started to snow we were driving home", "it started to snow when we were driving home", "when we were driving home it started to snow"]}
- reader 1: another correct answer, not accepted: ['When we were driving home, it started to snow.; It started to snow when we were driving home.']
- reader 2: another correct answer, not accepted: ['When it started to snow we were driving home; It started to snow when we were driving home; When we were driving home it started to snow']

