# Blind check drillmore1: flags for the judge

58 tasks, 2 readers.

## drillmore1-001 · B1.1 · mcq · zz-blind-drill-more-1.csv:2

Task: Choose the correct option: A: Can you help me move on Saturday? B: Sorry, I can't. ___ my parents in Liepāja. I've already bought the train ticket.
options: I visit | I'll visit | I'm visiting
Key: {"kind": "mcq", "correct": "I'm visiting", "wrong": ["I visit", "I'll visit"]}
- reader 2: a wrong option that fits: I'll visit (weak: ticket already bought)

## drillmore1-003 · B1.1 · gap · zz-blind-drill-more-1.csv:4

Task: We can't come to your party on Friday. We ___ (fly) to Spain that morning. The flight is at seven.
Key: {"kind": "gap", "accepted": [["are flying", "'re flying"]]}
- reader 1: answer not accepted: are flying / 're flying
- reader 1: another correct answer, not accepted: ['are going to fly; will be flying']
- reader 1: instruction: gap hint (fly) plus 'The flight is at seven' - fine; future arrangement not named, several forms possible
- reader 2: answer not accepted: are flying / 're flying
- reader 2: another correct answer, not accepted: ['are going to fly; will be flying']

## drillmore1-006 · B1.1 · gap · zz-blind-drill-more-1.csv:7

Task: Anna ___ (never / eat) sushi. She wants to try it tonight.
Key: {"kind": "gap", "accepted": [["has never eaten", "'s never eaten"]]}
- reader 1: another correct answer, not accepted: ["hasn't ever eaten"]

## drillmore1-007 · B1.1 · gap · zz-blind-drill-more-1.csv:8

Task: I ___ (never / write) a poem, but I'd like to try one day.
Key: {"kind": "gap", "accepted": [["have never written", "'ve never written"]]}
- reader 1: another correct answer, not accepted: ["haven't ever written"]

## drillmore1-008 · B1.1 · gap · zz-blind-drill-more-1.csv:9

Task: My aunt ___ (teach) at our school from 2010 to 2016. Now she is retired.
Key: {"kind": "gap", "accepted": [["taught"]]}
- reader 1: another correct answer, not accepted: ['was teaching (less natural)']
- reader 2: another correct answer, not accepted: ['was teaching (less natural)']

## drillmore1-012 · B1.1 · text · zz-blind-drill-more-1.csv:13

Task: Correct the mistake: I know my neighbour since we were children.
Key: {"kind": "text", "accepted": [["I have known my neighbour since we were children.", "I've known my neighbour since we were children."]]}
- reader 1: another correct answer, not accepted: ["I've known; I have known him/her since..."]
- reader 2: another correct answer, not accepted: ["I've known; I have been knowing is wrong"]

## drillmore1-013 · B1.1 · text · zz-blind-drill-more-1.csv:14

Task: Correct the mistake: My sister will can drive next year.
Key: {"kind": "text", "accepted": [["My sister will be able to drive next year.", "My sister'll be able to drive next year.", "Next year my sister will be able to drive.", "Next year my sister'll be able to drive."]]}
- reader 2: another correct answer, not accepted: ['My sister is going to be able to drive next year.']
- reader 2: instruction: Instruction does not say how to fix; 'can drive next year' also a fix

## drillmore1-014 · B1.1 · gap · zz-blind-drill-more-1.csv:15

Task: The doctor says I ___ (can) play football again in two weeks.
Key: {"kind": "gap", "accepted": [["will be able to", "'ll be able to"]]}
- reader 1: answer not accepted: can / will be able to
- reader 1: another correct answer, not accepted: ["can; 'll be able to; will be able to (both correct English)"]
- reader 1: instruction: (can) hint gives away; 'can' and 'will be able to' both fit
- reader 2: another correct answer, not accepted: ['can']
- reader 2: instruction: Instruction (can) is ambiguous: 'can' alone is also correct, so the answer is not unique
- the readers disagree

## drillmore1-016 · B2.1 · mcq · zz-blind-drill-more-1.csv:17

Task: Choose the correct option: When I came home, the kitchen smelled of smoke, but nobody was there. My son ___ pancakes.
options: has been making | had been making | was making
Key: {"kind": "mcq", "correct": "had been making", "wrong": ["was making", "has been making"]}
- reader 1: a wrong option that fits: was making is possible English
- reader 2: a wrong option that fits: was making (weak: nobody was there)

## drillmore1-018 · B2.1 · gap · zz-blind-drill-more-1.csv:19

Task: Her eyes were red when I saw her. She ___ (cry).
Key: {"kind": "gap", "accepted": [["had been crying", "'d been crying", "had cried", "'d cried"]]}
- reader 1: another correct answer, not accepted: ['was crying; had cried (less natural)']
- reader 2: another correct answer, not accepted: ['had cried; was crying']
- reader 2: instruction: Answers 'was crying' and 'had cried' also fit the context

## drillmore1-019 · B2.1 · gap · zz-blind-drill-more-1.csv:20

Task: By the time the taxi came, we ___ (stand) in the rain for half an hour.
Key: {"kind": "gap", "accepted": [["had been standing", "'d been standing", "had stood", "'d stood"]]}
- reader 1: another correct answer, not accepted: ['had stood (less natural); were standing']
- reader 2: another correct answer, not accepted: ['had stood; were standing (weak)']

## drillmore1-021 · B2.1 · mcq · zz-blind-drill-more-1.csv:22

Task: Choose the correct option: By lunchtime, Ben ___ three cups of coffee, so he felt a bit nervous.
options: had drunk | had been drinking | was drinking
Key: {"kind": "mcq", "correct": "had drunk", "wrong": ["had been drinking", "was drinking"]}
- reader 1: a wrong option that fits: had been drinking is grammatical English but odd with a counted amount

## drillmore1-023 · B2.1 · order · zz-blind-drill-more-1.csv:24

Task: Put the words in order.
word_cards: tired | had | very | studying | so | been | all | was | she | she | night
Key: {"kind": "order", "sentence": "she had been studying all night so she was very tired", "also": []}
- reader 1: level: B2.1 task but sentence is simple; fine
- reader 2: another correct answer, not accepted: ['She was very tired so she had been studying all night (grammatical but illogical)']
- reader 2: instruction: Cards allow a second, illogical order; 'so' is ambiguous

## drillmore1-034 · A2.1 · gap · zz-blind-drill-more-1.csv:35

Task: Complete with the correct form of the verb: Nobody in our office ___ (smoke).
Key: {"kind": "gap", "accepted": [["smokes"]]}
- reader 1: another correct answer, not accepted: ['smoked (past, nothing in the task excludes it)']

## drillmore1-037 · A2.2 · gap · zz-blind-drill-more-1.csv:38

Task: Can you call back later? We ___ (have) dinner.
Key: {"kind": "gap", "accepted": [["are having", "'re having"]]}
- reader 1: answer not accepted: are having / 're having
- reader 2: answer not accepted: are having / 're having

## drillmore1-038 · A2.2 · gap · zz-blind-drill-more-1.csv:39

Task: ___ Peter ___ (work) today? His car isn't here.
Key: {"kind": "gap", "accepted": [["Is"], ["working"]]}
- reader 1: another correct answer, not accepted: ['Does / work (also correct English; Is working fits the car clue better)']
- reader 2: another correct answer, not accepted: ['Does / work']

## drillmore1-039 · A2.2 · gap · zz-blind-drill-more-1.csv:40

Task: Turn off the TV, please. Nobody ___ (watch) it.
Key: {"kind": "gap", "accepted": [["is watching", "'s watching"]]}
- reader 1: answer not accepted: is watching / 's watching
- reader 1: another correct answer, not accepted: ['watches (less natural)']
- the readers disagree

## drillmore1-042 · A2.2 · gap · zz-blind-drill-more-1.csv:43

Task: I ___ (see) the doctor at ten tomorrow. I've got an appointment.
Key: {"kind": "gap", "accepted": [["am seeing", "'m seeing"]]}
- reader 1: answer not accepted: am seeing / 'm seeing
- reader 1: another correct answer, not accepted: ['am going to see; will see (less natural)']
- reader 2: answer not accepted: am seeing / 'm seeing
- reader 2: another correct answer, not accepted: ['am going to see']

## drillmore1-047 · A2.2 · gap · zz-blind-drill-more-1.csv:48

Task: What ___ you ___ (do) at ten o'clock yesterday morning?
Key: {"kind": "gap", "accepted": [["were"], ["doing"]]}
- reader 2: another correct answer, not accepted: ['did / do']
- reader 2: instruction: 'did ... do' also correct, so the answer is not unique

## drillmore1-049 · A2.2 · text · zz-blind-drill-more-1.csv:50

Task: Join the sentences with when: I was having breakfast. The postman came.
Key: {"kind": "text", "accepted": [["I was having breakfast when the postman came.", "When the postman came, I was having breakfast.", "When the postman came I was having breakfast."]]}
- reader 1: another correct answer, not accepted: ['The postman came when I was having breakfast (different meaning; sentence order swap)']
- reader 2: another correct answer, not accepted: ['When I was having breakfast, the postman came.']

## drillmore1-050 · A2.2 · order · zz-blind-drill-more-1.csv:51

Task: Put the words in order.
word_cards: when | we | driving | to | home | started | it | were | snow
Key: {"kind": "order", "sentence": "we were driving home when it started to snow", "also": ["when it started to snow we were driving home"]}
- reader 1: another correct answer, not accepted: ['It started to snow when we were driving home.']
- reader 2: answer not accepted: It started to snow when we were driving home.
- the readers disagree

