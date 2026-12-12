# Blind check eev1212: flags for the judge

17 tasks, 2 readers.

## eev1212-001 · A2.2 · gap · each-every-move-1.csv:2

Task: Every child in the class ___ a pet. (have)
Key: {"kind": "gap", "accepted": [["has", "has got"]]}
- reader 1: instruction: Hint (have) gives the verb; 'has got' is also correct (BrE).
- reader 2: instruction: '(have)' hint: 'has got' is also correct (less formal).

## eev1212-004 · A2.2 · gap · each-every-move-1.csv:5

Task: Write *all* or *every*: We go swimming ___ Saturday morning.
Key: {"kind": "gap", "accepted": [["every"]]}
- reader 2: another correct answer, not accepted: [['all']]
- reader 2: instruction: 'all Saturday morning' is correct English but means the whole morning; with 'We go swimming' (habit) it is less natural. Learner may type 'all' and be marked wrong; consider excluding.

## eev1212-005 · A2.2 · text · each-every-move-1.csv:6

Task: Correct the mistake: Every students in my class speaks English.
Key: {"kind": "text", "accepted": [["Every student in my class speaks English."]]}
- reader 1: another correct answer, not accepted: ['All the students in my class speak English.', 'All students in my class speak English.', 'Each student in my class speaks English.']
- reader 2: another correct answer, not accepted: ['Each student in my class speaks English.', 'All the students in my class speak English.', 'All students in my class speak English.']
- reader 2: instruction: Instruction does not say how much to change; 'All the students ... speak' is a valid but bigger correction.

## eev1212-006 · B1.1 · gap · each-every-move-1.csv:7

Task: Write *each* or *every*: She wore a ring on ___ hand, one gold and one silver.
Key: {"kind": "gap", "accepted": [["each"]]}
- reader 1: instruction: Fine; 'one gold and one silver' gives it away strongly but that is the point.
- reader 2: instruction: 'every hand' is not natural for two hands; only 'each' fits.

## eev1212-007 · B1.1 · mcq · each-every-move-1.csv:8

Task: Which sentence is NOT correct?
options: All the guests have a key. | Each of the rooms have a TV. | Every flat has a kitchen. | Each room has a TV.
Key: {"kind": "mcq", "correct": "Each of the rooms have a TV.", "wrong": ["Each room has a TV.", "Every flat has a kitchen.", "All the guests have a key."]}
- reader 2: sense: 'Each of the rooms have' is common in informal speech, but 'has' is the standard form; fine for the task.

## eev1212-009 · B1.1 · text · each-every-move-1.csv:10

Task: Say it another way with *whole*: I've lived in this town all my life.
Key: {"kind": "text", "accepted": [["I've lived in this town my whole life.", "I have lived in this town my whole life."]]}
- reader 1: another correct answer, not accepted: ["I've lived in this town the whole of my life.", 'I have lived in this town for my whole life.', "I've lived in this town for my whole life."]
- reader 2: another correct answer, not accepted: ["I've lived in this town for my whole life.", "I've lived in this town for the whole of my life.", "I've lived in this town the whole of my life."]

## eev1212-010 · B1.1 · order · each-every-move-1.csv:11

Task: Put the words in order.
word_cards: free | a | guest | every | gets | party | drink | the | at
Key: {"kind": "order", "sentence": "every guest gets a free drink at the party", "also": []}
- reader 1: answer not accepted: every guest at the party gets a free drink
- reader 1: another correct answer, not accepted: ['at the party every guest gets a free drink']
- reader 1: instruction: Order is quite open (3 valid orders); 'the guest at every party gets a free drink' is also grammatical but odd.
- reader 2: answer not accepted: every guest at the party gets a free drink
- reader 2: another correct answer, not accepted: ['at the party every guest gets a free drink']
- reader 2: sense: Natural; 'at the party' can move to start or end.

## eev1212-011 · A2.1 · mcq · each-every-move-1.csv:12

Task: Choose the correct option: The cat jumped ___ the box and went to sleep.
options: to | into | in
Key: {"kind": "mcq", "correct": "into", "wrong": ["in", "to"]}
- reader 1: a wrong option that fits: in: 'jumped in the box' is correct English too (esp. American/informal).
- reader 2: a wrong option that fits: in (acceptable: 'jumped in the box', less precise than 'into')

## eev1212-012 · A2.1 · mcq · each-every-move-1.csv:13

Task: Choose the correct option: We walked ___ the bridge to the other side of the river.
options: into | across | along
Key: {"kind": "mcq", "correct": "across", "wrong": ["along", "into"]}
- reader 1: a wrong option that fits: along: 'walked along the bridge to the other side' is acceptable, less natural.
- reader 2: a wrong option that fits: along ('walked along the bridge to the other side' is also correct)

## eev1212-013 · A2.1 · gap · each-every-move-1.csv:14

Task: He got ___ ___ the taxi and paid the driver.
Key: {"kind": "gap", "accepted": [["out"], ["of"]]}
- reader 1: another correct answer, not accepted: [['back', 'into']]
- reader 1: instruction: Two gaps with no hint; 'got into the taxi' is more natural for the start and does not fit two gaps; answer only deducible from 'paid the driver'. 'got out of' vs 'got in to' ambiguity; learners may type 'into' in one gap.
- reader 2: instruction: Two gaps with no cue; 'out of' is the only fit but 'got into the taxi and paid' could mislead (still gives one word, not two).

## eev1212-014 · A2.1 · mcq · each-every-move-1.csv:15

Task: Choose the correct option: The train goes ___ a long tunnel under the mountain.
options: through | across | past
Key: {"kind": "mcq", "correct": "through", "wrong": ["across", "past"]}
- reader 2: a wrong option that fits: past (grammatically possible: the train passes by a tunnel, but weak with 'goes ... a long tunnel under the mountain')

## eev1212-015 · A2.1 · text · each-every-move-1.csv:16

Task: Correct the mistake: I usually go to home after work.
Key: {"kind": "text", "accepted": [["I usually go home after work.", "After work, I usually go home."]]}
- reader 2: another correct answer, not accepted: ['I usually go back home after work.', 'I usually go to my house after work.']

## eev1212-016 · A2.1 · gap · each-every-move-1.csv:17

Task: We arrived ___ London late at night. (a city)
Key: {"kind": "gap", "accepted": [["in"]]}
- reader 1: another correct answer, not accepted: [['at']]
- reader 1: instruction: 'at London' is possible but unusual; hint '(a city)' gives the answer away somewhat.
- reader 2: instruction: Hint '(a city)' is superfluous as a cue: 'at London' is not possible anyway; it nearly gives the rule away.

## eev1212-017 · A2.1 · gap · each-every-move-1.csv:18

Task: He climbed ___ the ladder to fix the roof.
Key: {"kind": "gap", "accepted": [["up"]]}
- reader 1: another correct answer, not accepted: [['on']]
- reader 1: instruction: 'climbed on the ladder' is possible but less natural.

