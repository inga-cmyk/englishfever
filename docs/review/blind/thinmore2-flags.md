# Blind check thinmore2: flags for the judge

63 tasks, 2 readers.

## thinmore2-004 · B2.1 · gap · zz-blind-thin-more-2.csv:5

Task: We didn't take an umbrella, so we got wet. If we ___ (take) one, we ___ (not / get) wet.
Key: {"kind": "gap", "accepted": [["had taken", "'d taken"], ["wouldn't have got", "would not have got", "wouldn't have gotten", "would not have gotten"]]}
- reader 1: another correct answer, not accepted: ["would not have got; wouldn't have gotten; would not have gotten; 'd not have got; might/could not have got"]
- reader 2: another correct answer, not accepted: ["would not have got; wouldn't have gotten; would not have gotten; might/could not have got"]

## thinmore2-005 · B2.1 · gap · zz-blind-thin-more-2.csv:6

Task: Tom failed the test last week. He ___ (not / fail) if he ___ (read) the questions more carefully.
Key: {"kind": "gap", "accepted": [["wouldn't have failed", "would not have failed"], ["had read", "'d read"]]}
- reader 1: another correct answer, not accepted: ["would not have failed; might not have failed; couldn't have failed"]
- reader 2: another correct answer, not accepted: ['would not have failed; might/could not have failed']

## thinmore2-006 · B2.1 · text · zz-blind-thin-more-2.csv:7

Task: Write one sentence with if: The alarm didn't ring, so I overslept.
Key: {"kind": "text", "accepted": [["If the alarm had rung, I wouldn't have overslept.", "If the alarm had rung, I would not have overslept.", "I wouldn't have overslept if the alarm had rung.", "I would not have overslept if the alarm had rung.", "If the alarm had gone off, I wouldn't have overslept.", "I wouldn't have overslept if the alarm had gone off."]]}
- reader 1: another correct answer, not accepted: ["I wouldn't have overslept if the alarm had rung; could/might not have overslept; If the alarm had gone off, ..."]
- reader 2: another correct answer, not accepted: ["I wouldn't have overslept if the alarm had rung; If the alarm had rung, I would not have overslept; might not have overslept; If the alarm hadn't failed to ring, I would have woken up; If the alarm had gone off, ..."]
- reader 2: instruction: Several correct sentences (any clause order, might/could); fine if checker is generous

## thinmore2-008 · B2.1 · gap · zz-blind-thin-more-2.csv:9

Task: If the weather had been better, we ___ (might / go) to the beach.
Key: {"kind": "gap", "accepted": [["might have gone"]]}
- reader 1: another correct answer, not accepted: ['may have gone is not correct here']
- reader 2: another correct answer, not accepted: ['might have gone to the beach (only this form); could have gone is not the given verb']

## thinmore2-011 · B2.1 · gap · zz-blind-thin-more-2.csv:12

Task: Our flat is very small. If we ___ (have) a bigger flat, we ___ (invite) more friends.
Key: {"kind": "gap", "accepted": [["had"], ["would invite", "'d invite", "could invite", "might invite"]]}
- reader 1: another correct answer, not accepted: ["'d invite; could invite; might invite; would be able to invite is two words"]
- reader 2: another correct answer, not accepted: ["'d invite; could invite; might invite"]

## thinmore2-012 · B2.1 · gap · zz-blind-thin-more-2.csv:13

Task: I sleep badly, so I drink a lot of coffee. I ___ (not / drink) so much coffee if I ___ (sleep) better.
Key: {"kind": "gap", "accepted": [["wouldn't drink", "would not drink"], ["slept"]]}
- reader 1: another correct answer, not accepted: ["would not drink; 'd not drink; might not drink; could not drink"]
- reader 2: another correct answer, not accepted: ["would not drink; could/might not drink; wouldn't have drunk / had slept (reading it as past habit, less fitting)"]

## thinmore2-013 · B2.1 · text · zz-blind-thin-more-2.csv:14

Task: Write one sentence with if: My phone is old, so I can't use the new app.
Key: {"kind": "text", "accepted": [["If my phone wasn't so old, I could use the new app.", "If my phone weren't so old, I could use the new app.", "If my phone wasn't old, I could use the new app.", "If my phone weren't old, I could use the new app.", "If I had a new phone, I could use the new app.", "If my phone were newer, I could use the new app.", "If my phone was newer, I could use the new app.", "I could use the new app if my phone wasn't so old.", "I could use the new app if my phone weren't so old.", "I could use the new app if I had a new phone.", "I could use the new app if my phone were newer.", "I could use the new app if my phone was newer.", "If my phone was newer, I would be able to use the new app.", "If my phone were newer, I would be able to use the new app.", "If I had a newer phone, I could use the new app.", "I could use the new app if I had a newer phone.", "I could use the new app if my phone wasn't old.", "I could use the new app if my phone weren't old.", "I would be able to use the new app if my phone was newer.", "I would be able to use the new app if my phone were newer."]]}
- reader 1: another correct answer, not accepted: ["If my phone was newer...; If my phone weren't so old, I could use the new app; I would be able to use..."]
- reader 2: another correct answer, not accepted: ["If my phone was newer...; If my phone weren't so old, I could use the new app; If I had a newer phone, I could use the new app; would be able to use"]
- reader 2: instruction: Open task: many correct answers; 'my phone were new' etc. fine

## thinmore2-014 · B2.1 · mcq · zz-blind-thin-more-2.csv:15

Task: Choose the correct option: Your friend has a bad toothache. You say: If I ___ you, I'd see a dentist today.
options: would be | were | am
Key: {"kind": "mcq", "correct": "were", "wrong": ["am", "would be"]}
- reader 1: level: A2/B1 'If I were you' advice; easy for B2.1

## thinmore2-016 · B2.1 · mcq · zz-blind-thin-more-2.csv:17

Task: Choose the correct option: I missed the last train, so I'm still at the station. If I had caught it, I ___ at home now.
options: would be | had been | would have been
Key: {"kind": "mcq", "correct": "would be", "wrong": ["would have been", "had been"]}
- reader 2: a wrong option that fits: would have been (marginal)

## thinmore2-019 · B2.1 · gap · zz-blind-thin-more-2.csv:20

Task: I lost my glasses yesterday. If I ___ (not / lose) them, I ___ (can) read this menu now.
Key: {"kind": "gap", "accepted": [["hadn't lost", "had not lost"], ["could"]]}
- reader 1: answer not accepted: hadn't lost / could read
- reader 1: another correct answer, not accepted: ['had not lost; would be able to read is not one word']
- reader 2: answer not accepted: hadn't lost / could read
- reader 2: another correct answer, not accepted: ["had not lost; would be able to read; 'd be able to read"]

## thinmore2-020 · B2.1 · gap · zz-blind-thin-more-2.csv:21

Task: We went to bed very late, and now we are tired. We ___ (not / be) so tired now if we ___ (go) to bed earlier.
Key: {"kind": "gap", "accepted": [["wouldn't be", "would not be"], ["had gone", "'d gone"]]}
- reader 1: another correct answer, not accepted: ["would not be; 'd not be"]
- reader 2: another correct answer, not accepted: ['would not be']

## thinmore2-021 · B2.1 · text · zz-blind-thin-more-2.csv:22

Task: Write one sentence with if: I ate too much at lunch, so I feel sick now.
Key: {"kind": "text", "accepted": [["If I hadn't eaten so much at lunch, I wouldn't feel sick now.", "If I had not eaten so much at lunch, I would not feel sick now.", "If I hadn't eaten too much at lunch, I wouldn't feel sick now.", "I wouldn't feel sick now if I hadn't eaten so much at lunch.", "I wouldn't feel sick now if I hadn't eaten too much at lunch.", "If I hadn't eaten so much at lunch, I wouldn't feel sick.", "If I hadn't eaten too much at lunch, I wouldn't feel sick.", "If I hadn't eaten so much at lunch, I wouldn't be feeling sick now.", "If I hadn't eaten too much at lunch, I wouldn't be feeling sick now.", "I would not feel sick now if I had not eaten so much at lunch.", "I wouldn't feel sick if I hadn't eaten so much at lunch.", "I wouldn't feel sick if I hadn't eaten too much at lunch.", "I wouldn't be feeling sick now if I hadn't eaten so much at lunch.", "I wouldn't be feeling sick now if I hadn't eaten too much at lunch."]]}
- reader 1: another correct answer, not accepted: ["If I hadn't eaten too much at lunch, I wouldn't be feeling sick now; I wouldn't feel sick now if I hadn't eaten too much at lunch"]
- reader 2: another correct answer, not accepted: ["I wouldn't feel sick now if I hadn't eaten too much at lunch; If I hadn't eaten too much...; wouldn't be feeling sick; wouldn't be sick"]
- reader 2: instruction: Open writing; many correct versions (accept 'too much' or 'so much', might/could)

## thinmore2-026 · B2.1 · gap · zz-blind-thin-more-2.csv:27

Task: 'I'll call you later.' → Mark promised he ___ (call) me later.
Key: {"kind": "gap", "accepted": [["would call", "'d call"]]}
- reader 1: another correct answer, not accepted: ["'d call; was going to call; would be calling"]
- reader 2: another correct answer, not accepted: ["'d call; was going to call (not the bracket form)"]

## thinmore2-027 · B2.1 · gap · zz-blind-thin-more-2.csv:28

Task: 'I've lost my passport.' → Eva told the police she ___ (lose) her passport.
Key: {"kind": "gap", "accepted": [["had lost", "'d lost"]]}
- reader 1: another correct answer, not accepted: ["'d lost; had not lost is wrong"]

## thinmore2-028 · B2.1 · gap · zz-blind-thin-more-2.csv:29

Task: 'The train is delayed.' → The announcer said the train ___ (be) delayed.
Key: {"kind": "gap", "accepted": [["was", "is"]]}
- reader 1: another correct answer, not accepted: ['had been (less usual); is (still true, Murphy)']
- reader 2: another correct answer, not accepted: ['is (if the train is still delayed); had been (less natural)']
- reader 2: instruction: Gap accepts both was and is; tense not fixed by context

## thinmore2-029 · B2.1 · text · zz-blind-thin-more-2.csv:30

Task: Report it. Start with *My neighbour said*: 'I don't like loud music.'
Key: {"kind": "text", "accepted": [["My neighbour said she didn't like loud music.", "My neighbour said he didn't like loud music.", "My neighbour said that she didn't like loud music.", "My neighbour said that he didn't like loud music.", "My neighbour said she doesn't like loud music.", "My neighbour said he doesn't like loud music.", "My neighbour said that she doesn't like loud music.", "My neighbour said that he doesn't like loud music."]]}
- reader 1: answer not accepted: My neighbour said (that) she didn't like loud music.
- reader 1: another correct answer, not accepted: ["he didn't like; she/he doesn't like (present, still true); did not like; with or without that"]
- reader 1: instruction: Pronoun he/she open; neighbour's gender unknown, accepted answers must include both
- reader 2: another correct answer, not accepted: ["My neighbour said he didn't like loud music; My neighbour said (that) she/he doesn't like loud music (still true)"]
- reader 2: instruction: Pronoun/gender open; present tense also acceptable in real English
- the readers disagree

## thinmore2-031 · B2.1 · gap · zz-blind-thin-more-2.csv:32

Task: Complete with *said* or *told*: Lisa ___ me that she was tired.
Key: {"kind": "gap", "accepted": [["told"]]}
- reader 1: instruction: Naming said or told gives a two-way choice; fine but the task is then recognition only

## thinmore2-033 · B2.1 · mcq · zz-blind-thin-more-2.csv:34

Task: 'Are you hungry?' Which sentence reports it?
options: My mum asked if I was hungry. | My mum asked was I hungry. | My mum asked that I was hungry.
Key: {"kind": "mcq", "correct": "My mum asked if I was hungry.", "wrong": ["My mum asked was I hungry.", "My mum asked that I was hungry."]}
- reader 2: a wrong option that fits: My mum asked was I hungry (nonstandard/Irish, marginal)

## thinmore2-034 · B2.1 · text · zz-blind-thin-more-2.csv:35

Task: Report the question. Start with *The doctor asked me*: 'How long have you had this pain?'
Key: {"kind": "text", "accepted": [["The doctor asked me how long I had had this pain.", "The doctor asked me how long I'd had this pain.", "The doctor asked me how long I had had the pain.", "The doctor asked me how long I'd had the pain.", "The doctor asked me how long I had had that pain.", "The doctor asked me how long I'd had that pain."]]}
- reader 1: another correct answer, not accepted: ["how long I'd had that pain; this/that; had had the pain"]
- reader 2: another correct answer, not accepted: ["how long I'd had this pain; how long I had had this pain; how long I'd had the pain"]
- reader 2: level: Level: B1-ish reported question, fine for B2.1

## thinmore2-038 · B2.1 · gap · zz-blind-thin-more-2.csv:39

Task: Report it: 'Turn off your phones, please.' → The teacher asked us ___ off our phones.
Key: {"kind": "gap", "accepted": [["to turn"]]}
- reader 1: another correct answer, not accepted: ['to switch']

## thinmore2-039 · B2.1 · text · zz-blind-thin-more-2.csv:40

Task: Report the order. Start with *The coach told the players*: 'Don't stop running!'
Key: {"kind": "text", "accepted": [["The coach told the players not to stop running.", "The coach told the players to not stop running.", "The coach told the players not to stop."]]}
- reader 1: another correct answer, not accepted: ["not to stop running (informal: to not stop running); never to stop running; The coach told the players that they shouldn't stop running (different structure)"]
- reader 2: another correct answer, not accepted: ['The coach told the players to keep running (changes wording)']
- reader 2: level: Report of an imperative is B1 level, below B2.1

## thinmore2-043 · B2.1 · gap · zz-blind-thin-more-2.csv:44

Task: Could you tell me how much this jacket ___ (cost)?
Key: {"kind": "gap", "accepted": [["costs"]]}
- reader 1: another correct answer, not accepted: ['will cost']
- reader 2: another correct answer, not accepted: ['would cost; will cost']

## thinmore2-044 · B2.1 · gap · zz-blind-thin-more-2.csv:45

Task: Do you know what time the last bus ___ (leave)?
Key: {"kind": "gap", "accepted": [["leaves"]]}
- reader 1: another correct answer, not accepted: ['will leave; is leaving']
- reader 2: another correct answer, not accepted: ['will leave; is leaving']

## thinmore2-046 · B2.1 · text · zz-blind-thin-more-2.csv:47

Task: Ask politely. Start with *Do you know*: Is the museum open on Mondays?
Key: {"kind": "text", "accepted": [["Do you know if the museum is open on Mondays?", "Do you know whether the museum is open on Mondays?", "Do you know if the museum's open on Mondays?", "Do you happen to know if the museum is open on Mondays?"]]}
- reader 1: another correct answer, not accepted: ['whether instead of if; is the museum open is wrong']

## thinmore2-052 · B2.1 · text · zz-blind-thin-more-2.csv:53

Task: Join the sentences. Start with *Despite*: The hotel was cheap. It was very clean.
Key: {"kind": "text", "accepted": [["Despite being cheap, the hotel was very clean.", "Despite the fact that it was cheap, the hotel was very clean.", "Despite the fact that the hotel was cheap, it was very clean.", "Despite its low price, the hotel was very clean.", "Despite being cheap, the hotel was clean."]]}
- reader 1: another correct answer, not accepted: ["Despite the hotel being cheap, it was very clean; Despite the hotel's cheapness...; Despite the low price, the hotel was very clean; Despite the hotel being cheap, it was very clean"]
- reader 1: instruction: Despite + noun/-ing is not shown; fine, but several wording variants possible
- reader 2: another correct answer, not accepted: ['Despite the hotel being cheap, it was very clean; Despite the low price, the hotel was very clean; Despite the fact that the hotel was cheap, it was very clean; Despite its low price, ...']
- reader 2: instruction: Many correct sentences; instruction does not say how to build the Despite phrase

## thinmore2-057 · B2.2 · mcq · zz-blind-thin-more-2.csv:58

Task: Choose the correct option: The streets were wet. It ___ all morning, but now the sun was shining.
options: has been raining | was raining | had been raining
Key: {"kind": "mcq", "correct": "had been raining", "wrong": ["was raining", "has been raining"]}
- reader 1: a wrong option that fits: was raining
- reader 1: sense: 'was raining all morning' is acceptable English; 'The streets were wet' context fits both past forms
- reader 2: a wrong option that fits: was raining
- reader 2: instruction: Context lets the simple past continuous fit; 'but now the sun was shining' does not clearly require past perfect

## thinmore2-058 · B2.2 · gap · zz-blind-thin-more-2.csv:59

Task: We ___ (drive) for six hours when we finally saw the sea.
Key: {"kind": "gap", "accepted": [["had been driving", "'d been driving"]]}
- reader 1: another correct answer, not accepted: ['had driven']
- reader 2: another correct answer, not accepted: ["had driven; 'd been driving"]

## thinmore2-059 · B2.2 · gap · zz-blind-thin-more-2.csv:60

Task: When Jack retired, he ___ (teach) at the same school since 1990.
Key: {"kind": "gap", "accepted": [["had been teaching", "'d been teaching", "had taught", "'d taught"]]}
- reader 2: another correct answer, not accepted: ["had taught; 'd been teaching"]

## thinmore2-060 · B2.2 · gap · zz-blind-thin-more-2.csv:61

Task: I was exhausted because I ___ (not / sleep) well for weeks.
Key: {"kind": "gap", "accepted": [["hadn't been sleeping", "had not been sleeping", "hadn't slept", "had not slept"]]}
- reader 1: another correct answer, not accepted: ["had not been sleeping; hadn't slept; had not slept"]
- reader 2: another correct answer, not accepted: ["had not been sleeping; hadn't slept; had not slept"]

## thinmore2-063 · B2.2 · text · zz-blind-thin-more-2.csv:64

Task: Correct the mistake: When the guests arrived, we had been cooking the whole dinner and it was ready.
Key: {"kind": "text", "accepted": [["When the guests arrived, we had cooked the whole dinner and it was ready.", "When the guests arrived, we'd cooked the whole dinner and it was ready.", "we had cooked the whole dinner and it was ready when the guests arrived.", "we'd cooked the whole dinner and it was ready when the guests arrived."]]}
- reader 1: another correct answer, not accepted: ['we had finished cooking the whole dinner; we had cooked the whole dinner; we cooked the whole dinner (less exact)']
- reader 1: instruction: Not clear which part to change or how far; several corrections possible (had cooked / had finished cooking / was cooking if ready is dropped)
- reader 2: another correct answer, not accepted: ['When the guests arrived, we had finished cooking and the dinner was ready; we had cooked the whole dinner and it was ready; we had been cooking the whole dinner and it was ready is wrong']
- reader 2: instruction: Instruction does not say what to change; several corrections possible (had cooked / had finished cooking / were cooking)

