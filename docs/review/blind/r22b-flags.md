# Blind check r22b: flags for the judge

23 tasks, 2 readers.

## r22b-002 · B1.2 · gap · built-in

Task: Be careful! You ___ off that chair! (fall)
Key: {"kind": "gap", "accepted": [["are going to fall", "'re going to fall", "will fall", "'ll fall"]]}
- reader 1: another correct answer, not accepted: [['might fall'], ['could fall']]
- reader 1: instruction: Gap allows will / going to / might / could; the task does not say which (warning, prediction). Too open.
- reader 2: answer not accepted: ['might fall']
- reader 2: another correct answer, not accepted: [['could fall'], ['may fall']]
- reader 2: instruction: Open: no frame decides between might/could/will/going to; many answers correct.
- the readers disagree

## r22b-003 · B1.1 · mcq · built-in

Task: You have just clicked Send. Tell a colleague: which sentence is correct?
options: The email was just send. | The email will be sent. | The email is sending. | The email has just been sent.
Key: {"kind": "mcq", "correct": "The email has just been sent.", "wrong": ["The email was just send.", "The email will be sent.", "The email is sending."]}
- reader 1: a wrong option that fits: 'The email is sending.' fits informally (in progress); 'The email will be sent.' is possible if it is queued.
- reader 1: instruction: 'Tell a colleague' is fine, but the situation is needed only weakly; 'just' in the key option gives the answer away.
- reader 2: instruction: 'just' and 'just clicked' point to the answer; slightly gives it away.

## r22b-004 · B1.1 · mcq · built-in

Task: Which sentence is correct?
options: If I was you, I will see a doctor. | If I were you, I would see a doctor. | If I would be you, I see a doctor. | If I am you, I will see a doctor.
Key: {"kind": "mcq", "correct": "If I were you, I would see a doctor.", "wrong": ["If I am you, I will see a doctor.", "If I would be you, I see a doctor.", "If I was you, I will see a doctor."]}
- reader 1: sense: Options 3 and 4 ('If I would be you, I see', 'If I am you, I will see') are forms nobody writes; option 1 is the only believable mistake (I was / I will).
- reader 2: sense: Option 1 'If I was you, I will' is the only believable error; options 3 and 4 are weak but fine.

## r22b-005 · B1.1 · gap · b1-cond-rep-1.csv:27

Task: Unless you ___ it regularly, the plant ___ . (water / die)
Key: {"kind": "gap", "accepted": [["water"], ["dies", "will die", "'ll die", "is going to die", "might die", "may die"]]}
- reader 1: instruction: Second gap not limited to will; 'is going to die', 'may/might die' also correct. 'Unless' with 'die' cue does not force will.
- reader 2: another correct answer, not accepted: [['water', "won't die"]]
- reader 2: instruction: 'won't die' also fits only if read oddly; main variants: will die / dies.

## r22b-006 · B1.2 · text · b1-cond-rep-1.csv:137

Task: Imagine it happened differently. Start with *If he*: He didn't practise, so he lost the match.
Key: {"kind": "text", "accepted": [["If he had practised, he wouldn't have lost the match.", "If he had practised, he would not have lost the match.", "If he had practiced, he wouldn't have lost the match.", "If he had practiced, he would not have lost the match.", "If he had practised, he might not have lost the match.", "If he had practiced, he might not have lost the match.", "he wouldn't have lost the match if he had practised.", "he would not have lost the match if he had practised.", "he wouldn't have lost the match if he had practiced.", "he would not have lost the match if he had practiced.", "he might not have lost the match if he had practised.", "he might not have lost the match if he had practiced."]]}
- reader 1: another correct answer, not accepted: ['If he had practised, he would have won the match.', "If he'd practised, he would have won the match.", "If he had practiced, he wouldn't have lost the match. (US spelling)", "If he had practised, he wouldn't have lost."]
- reader 1: instruction: Learner may write 'would have won' (a different but correct sentence); 'Imagine it happened differently' is natural but the third conditional is not named, fine.
- reader 2: another correct answer, not accepted: ['If he had practised, he would have won the match.', 'If he had practised, he would have won.']
- reader 2: instruction: Open: 'would have won' is also a natural result; American 'practiced' correct.

## r22b-007 · B1.2 · gap · b1-cond-rep-1.csv:171

Task: 'I can help you.' → He told me ___.
Key: {"kind": "gap", "accepted": [["he could help me", "that he could help me", "he can help me", "that he can help me", "he was able to help me", "that he was able to help me"]]}
- reader 1: instruction: Gap holds several words, learner can add 'that'; instruction gives no hint on how many words.
- reader 2: another correct answer, not accepted: [["he'd help me"]]
- reader 2: instruction: Open gap: could/would/can all acceptable; 'that' optional.

## r22b-008 · B1.2 · gap · b1-cond-rep-1.csv:232

Task: Do you know ___ she lives?
word_cards: where | did | where does
Key: {"kind": "gap", "accepted": [["where"]]}
- reader 1: instruction: No instruction at all. Only one gap but cards 'did' / 'where does' are weak distractors ('where does' is even two words, a different kind of card); the task is too easy for B1.2.
- reader 1: level: Indirect questions are fine for B1.2 but the task is just a choice of one word.
- reader 2: instruction: 'where does' and 'did' are not believable distractors for one gap; the gap needs only one card, so it is very easy.
- reader 2: level: Easy for B1.2.
- reader 2: sense: 'where does' is a word group, not a single card like the others.

## r22b-009 · B1.1 · text · b1-new-1.csv:34

Task: Make the sentence negative: We used to have a car.
Key: {"kind": "text", "accepted": [["We didn't use to have a car.", "We did not use to have a car.", "We never used to have a car.", "We used not to have a car."]]}
- reader 1: another correct answer, not accepted: ["We didn't used to have a car."]
- reader 1: instruction: Duplicate of r22b-010 (same pattern); 'Make the sentence negative' allows 'never used to', so the target is open.
- reader 2: another correct answer, not accepted: ["We didn't used to have a car.", 'We never had a car.']
- reader 2: instruction: Open: 'never used to' is also natural; 'didn't used to' is common but nonstandard.

## r22b-010 · B1.1 · text · b1-new-1.csv:35

Task: Make the sentence negative: She used to play tennis.
Key: {"kind": "text", "accepted": [["She didn't use to play tennis.", "She did not use to play tennis.", "She never used to play tennis.", "She used not to play tennis."]]}
- reader 1: another correct answer, not accepted: ["She didn't used to play tennis."]
- reader 1: instruction: Near duplicate of r22b-009; 'never used to' also correct.
- reader 2: another correct answer, not accepted: ["She didn't used to play tennis."]
- reader 2: instruction: Same as 009: 'never used to' also natural; duplicate of 009 pattern.

## r22b-011 · B1.2 · text · b1-new-2.csv:40

Task: Join the two sentences: I met a man. His dog can open doors.
Key: {"kind": "text", "accepted": [["I met a man whose dog can open doors.", "I met a man with a dog that can open doors.", "I met a man with a dog which can open doors.", "I met a man who has a dog that can open doors.", "I met a man who has a dog which can open doors."]]}
- reader 1: another correct answer, not accepted: ['I met a man whose dog could open doors.']
- reader 1: instruction: Instruction does not say 'use whose'; many correct joins, so marking is difficult.
- reader 2: another correct answer, not accepted: ['I met a man whose dog could open doors.', 'I met a man who has a dog who can open doors.']
- reader 2: instruction: 'Join' does not say how; whose is not required, many joins correct.
- reader 2: level: 'whose' is more B2 than B1.2.

## r22b-012 · B1.1 · gap · b1-new-3.csv:69

Task: Who ___ the last piece of cake? (eat)
Key: {"kind": "gap", "accepted": [["ate", "has eaten", "'s eaten"]]}
- reader 1: another correct answer, not accepted: [['did eat']]
- reader 1: instruction: Past simple and present perfect both fit; no time context to decide.
- reader 2: another correct answer, not accepted: [['did eat']]
- reader 2: instruction: Present perfect 'has eaten' also correct (cake just gone); no time context.

## r22b-013 · B1.1 · order · b1-new-5.csv:139

Task: Put the words in order.
word_cards: the | in | was | there | nothing | fridge
Key: {"kind": "order", "sentence": "there was nothing in the fridge", "also": ["in the fridge there was nothing"]}
- reader 1: instruction: Second order is grammatical but literary.
- reader 1: level: Very easy for B1.1 (6 words, fixed phrase); nearer A2.

## r22b-014 · B1.1 · gap · b1-tenses-1.csv:61

Task: I ___ my brother at the airport at six, so I can't come to the meeting. (meet)
Key: {"kind": "gap", "accepted": [["am meeting", "'m meeting", "am going to meet", "will be meeting", "'ll be meeting"]]}
- reader 1: another correct answer, not accepted: [['will meet'], ["'ll meet"]]
- reader 1: instruction: Present continuous for arrangements is the aim but 'going to' / 'will be meeting' also correct; 'will meet' is less natural.
- reader 2: instruction: Contractions and going to also correct; the arrangement 'so I can't come' hints at the tense.

## r22b-015 · B1.1 · text · b1-tenses-1.csv:66

Task: Make a question with *When*: Your parents are visiting you on Saturday.
Key: {"kind": "text", "accepted": [["When are your parents visiting you?", "When are your parents visiting?", "When are your parents going to visit you?", "When are your parents going to visit?", "When are your parents coming to visit you?"]]}
- reader 1: another correct answer, not accepted: ['When do your parents visit you?', 'When are your parents visiting you on Saturday?']
- reader 1: instruction: The given sentence already contains the answer (Saturday), so the learner only drops it; copying task.
- reader 1: sense: Asking 'When' about a time that is already known is illogical.
- reader 2: another correct answer, not accepted: ['When are your parents coming?', 'When are your parents visiting you on Saturday?']
- reader 2: instruction: The answer 'on Saturday' is in the sentence and must be dropped; unclear whether to keep it. Open.
- reader 2: sense: Question with When keeping 'on Saturday' is odd; learner may be unsure.

## r22b-016 · B1.1 · order · b1-tenses-1.csv:85

Task: Put the words in order.
word_cards: lost | didn't | so | sign | he | he | see | the | got
Key: {"kind": "order", "sentence": "he didn't see the sign so he got lost", "also": []}
- reader 1: another correct answer, not accepted: ["he got lost so he didn't see the sign"]
- reader 1: instruction: Both orders use all cards; the second ('he got lost so he didn't see the sign') is grammatical but illogical. Duplicate 'he' card is confusing: no capital letter or comma to guide.
- reader 1: sense: Reversed order is grammatical, so it needs the logic to exclude it.
- reader 2: another correct answer, not accepted: ["he got lost so he didn't see the sign"]
- reader 2: instruction: No capital letter or comma card; the logical order is the only sensible one, but the reverse is grammatical.
- reader 2: sense: Reverse order is illogical but grammatical; duplicate card 'he' fine.

## r22b-017 · B1.1 · text · b1-tenses-1.csv:99

Task: Make a question with How long: They stayed in Rome for a week.
Key: {"kind": "text", "accepted": [["How long did they stay in Rome?", "How long did they stay?", "How long did they stay in Rome for?", "How long did they stay for?"]]}
- reader 1: another correct answer, not accepted: ['How long were they in Rome?', 'How long did they stay there?']
- reader 1: instruction: Near duplicate of r22b-001 pattern; the answer 'for a week' is in the prompt (copying).
- reader 2: another correct answer, not accepted: ['How long did they stay there?']
- reader 2: instruction: Rest of sentence, 'for a week', must be dropped; ok.

## r22b-018 · B1.2 · match · b1-tenses-1.csv:102

Task: Match the two halves.
left: He used to smoke, | She used to live abroad, | We used to argue a lot, | They used to have a dog,
right: but he gave it up. | but she moved back. | but now we get on well. | but it died.
Key: {"kind": "match", "pairs": [["He used to smoke,", "but he gave it up."], ["She used to live abroad,", "but she moved back."], ["We used to argue a lot,", "but now we get on well."], ["They used to have a dog,", "but it died."]]}
- reader 1: instruction: Solvable by matching pronouns (he/she/we/it) and meaning only; 'used to' is not tested.
- reader 1: level: Too easy for B1.2.
- reader 2: instruction: Pronoun match (he/she/we/they) and 'now we' solve it without reading grammar.
- reader 2: level: Easy for B1.2; no used-to knowledge needed.
- reader 2: sense: 'but she moved back' fits only 'She'; unique pairing.

## r22b-019 · B1.2 · order · b1-tenses-2.csv:8

Task: Put the words in order.
word_cards: time | have | that | i | sushi | the | first | it's | tried
Key: {"kind": "order", "sentence": "it's the first time that i have tried sushi", "also": ["it's the first time i have tried that sushi"]}
- reader 1: instruction: Order is nearly forced; the present perfect after 'the first time' is the real point.
- reader 2: another correct answer, not accepted: ["it's the first time i have tried sushi"]
- reader 2: instruction: Card 'that' is optional only if dropped, but all cards must be used, so unique.

## r22b-020 · B1.1 · text · b1-upgrades-1.csv:56

Task: Make it polite: Where is the nearest bank?
Key: {"kind": "text", "accepted": [["Could you tell me where the nearest bank is?", "Can you tell me where the nearest bank is?", "Do you know where the nearest bank is?", "Could you please tell me where the nearest bank is?", "Could you tell me where the nearest bank is, please?", "Can you please tell me where the nearest bank is?", "Would you mind telling me where the nearest bank is?", "Do you happen to know where the nearest bank is?", "I wonder where the nearest bank is.", "I was wondering where the nearest bank is.", "I'd like to know where the nearest bank is.", "Would you tell me where the nearest bank is?", "Could you possibly tell me where the nearest bank is?"]]}
- reader 1: instruction: 'Make it polite' is open: many correct frames. Learner cannot know that an indirect question is wanted; 'Where is the nearest bank, please?' is also polite.
- reader 2: another correct answer, not accepted: ['Excuse me, where is the nearest bank, please?']
- reader 2: instruction: Open: 'polite' allows many; does not say to use an indirect question, so 'Excuse me, where is the nearest bank, please?' also polite.

## r22b-021 · B1.2 · gap · compare-past-1.csv:39

Task: We weren't hungry. We ___ lunch. (just / have)
Key: {"kind": "gap", "accepted": [["had just had", "'d just had"]]}
- reader 1: another correct answer, not accepted: [['just had'], ['had had']]
- reader 1: instruction: 'just had' (past simple) is correct in American English and fits the cue.
- reader 2: instruction: Fine.

## r22b-022 · B1.2 · gap · compare-past-1.csv:43

Task: Kate ___ home when I phoned. (just / get)
Key: {"kind": "gap", "accepted": [["had just got", "'d just got", "had just gotten", "was just getting"]]}
- reader 1: another correct answer, not accepted: [['just got'], ['had got']]
- reader 1: instruction: Past perfect, past continuous and past simple (just got) all fit; ambiguous.
- reader 1: level: Past perfect with 'just' is fine for B1.2.
- reader 2: another correct answer, not accepted: [['had just arrived']]
- reader 2: instruction: 'was just getting' also correct; 'had just gotten' is American; 'arrived' not allowed by hint.

## r22b-023 · B1.2 · mcq · comparison-1.csv:46

Task: What is the difference between 'This book is more interesting than that one' and 'This book is as interesting as that one'?
options: The first is past; the second is future. | The first: one book is more interesting. The second: they are equal. | Both say exactly the same thing. | The first: they are equal. The second: one book is more interesting.
Key: {"kind": "mcq", "correct": "The first: one book is more interesting. The second: they are equal.", "wrong": ["The first: they are equal. The second: one book is more interesting.", "Both say exactly the same thing.", "The first is past; the second is future."]}
- reader 1: instruction: Asks for a metalinguistic explanation; options 1 and 4 are absurd.
- reader 1: level: Comparatives and as...as are A2 content; too easy for B1.2.
- reader 1: sense: Wrong options 1 (past/future) and 3 are not believable mistakes.
- reader 2: level: Easy for B1.2: other options are absurd (past/future) or exact reversal.
- reader 2: sense: Option 1 'past/future' is not a believable mistake.

