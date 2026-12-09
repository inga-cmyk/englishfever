# Blind check r22: flags for the judge

99 tasks, 2 readers.

## r22-001 · B1.1 · gap · built-in

Task: These days more people ___ from home. (work)
Key: {"kind": "gap", "accepted": [["are working", "work"]]}
- reader 2: instruction: Both 'work' and 'are working' are correct; 'These days' allows either.

## r22-003 · B1.1 · text · built-in

Task: Make a question with How long: She has worked here since June.
Key: {"kind": "text", "accepted": [["How long has she worked here?", "How long has she been working here?"]]}
- reader 1: another correct answer, not accepted: ['How long has she worked here for?']

## r22-006 · B1.2 · gap · built-in

Task: Use be going to for a prediction based on what you see: Be careful! You ___ off that chair! (fall)
Key: {"kind": "gap", "accepted": [["are going to fall"]]}
- reader 1: instruction: Names the form (be going to), so the answer is given away.

## r22-010 · B1.1 · mcq · built-in

Task: My car ___ repaired, so I can drive again.
options: has being | has been | have been | is been
Key: {"kind": "mcq", "correct": "has been", "wrong": ["have been", "is been", "has being"]}
- reader 1: sense: 'is been' is a form few learners write.

## r22-011 · B1.1 · mcq · built-in

Task: Tell a colleague the news: the email is now sent. Which sentence is correct?
options: The email has just been sent. | The email will be sent. | The email was just send. | The email is sending.
Key: {"kind": "mcq", "correct": "The email has just been sent.", "wrong": ["The email was just send.", "The email will be sent.", "The email is sending."]}
- reader 1: instruction: 'is now sent' in the situation is odd and nudges toward the passive; 'will be sent' is the only other plausible option and clearly wrong.
- reader 2: instruction: 'the email is now sent' nearly gives the form away; 'will be sent' is the only distractor with real fit but is future, so fine.

## r22-012 · B1.1 · gap · built-in

Task: I'll call you as soon as I ___ at the station. (arrive)
Key: {"kind": "gap", "accepted": [["arrive", "have arrived", "'ve arrived"]]}
- reader 1: level: Very easy for B1 (verb given, only a tense/form choice).

## r22-013 · B1.1 · order · built-in

Task: Put the words in order.
word_cards: will | miss | you | the | you | hurry | unless | train
Key: {"kind": "order", "sentence": "unless you hurry you will miss the train", "also": ["you will miss the train unless you hurry"]}
- reader 2: sense: 'you' appears twice; with a comma-free start, the card order is ambiguous but all correct.

## r22-014 · B1.2 · text · built-in

Task: Rewrite with unless: If you don't practise, you won't improve.
Key: {"kind": "text", "accepted": [["Unless you practise, you won't improve.", "Unless you practice, you won't improve.", "You won't improve unless you practise.", "You won't improve unless you practice.", "You will not improve unless you practise.", "You will not improve unless you practice."]]}
- reader 2: another correct answer, not accepted: ["Unless you practice, you won't improve. (US)"]

## r22-015 · B1.1 · mcq · built-in

Task: Which sentence is correct?
options: If I am you, I will talk to a few bakers first. | If I would be you, I talk to a few bakers first. | If I was you, I will talk to a few bakers first. | If I were you, I would talk to a few bakers first.
Key: {"kind": "mcq", "correct": "If I were you, I would talk to a few bakers first.", "wrong": ["If I am you, I will talk to a few bakers first.", "If I would be you, I talk to a few bakers first.", "If I was you, I will talk to a few bakers first."]}
- reader 1: instruction: 'a few bakers' is an odd context for advice; unexplained.
- reader 2: a wrong option that fits: 'If I was you, I will...' is not correct; none else fits.

## r22-019 · B1.1 · gap · b1-cond-rep-1.csv:27

Task: Unless you ___ it regularly, the plant ___ . (water / die)
Key: {"kind": "gap", "accepted": [["water"], ["dies"]]}
- reader 1: answer not accepted: ['water', 'will die']
- reader 1: another correct answer, not accepted: [['water', "'ll die"], ['water', 'is going to die'], ['water', 'may die'], ['water', 'might die']]
- reader 2: answer not accepted: ['water', 'will die']
- reader 2: another correct answer, not accepted: [['water', "'ll die"], ['water', 'is going to die'], ['water', "won't survive"]]
- reader 2: instruction: 'Unless you water' (not 'don't water') is the form; second gap open: will die / is going to die.

## r22-020 · B1.1 · gap · b1-cond-rep-1.csv:53

Task: We ___ the match if the rain ___ .
word_cards: won't stop | would cancel | doesn't stop | will cancel
Key: {"kind": "gap", "accepted": [["will cancel"], ["doesn't stop"]]}
- reader 1: a wrong option that fits: 'would cancel' with 'doesn't stop' is grammatically possible (less standard mix); 'won't stop' wrong after if.

## r22-023 · B1.2 · text · b1-cond-rep-1.csv:137

Task: Imagine it happened differently. Start with *If he*: He didn't practise, so he lost the match.
Key: {"kind": "text", "accepted": [["If he had practised, he wouldn't have lost the match.", "If he had practised, he would not have lost the match.", "If he had practiced, he wouldn't have lost the match.", "If he had practiced, he would not have lost the match.", "he wouldn't have lost the match if he had practised.", "he would not have lost the match if he had practised.", "he wouldn't have lost the match if he had practiced.", "he would not have lost the match if he had practiced."]]}
- reader 1: another correct answer, not accepted: ['If he had practised, he might not have lost the match.', 'If he had practised, he would have won the match.']
- reader 1: instruction: Asterisks around 'If he' show as markup.
- reader 2: another correct answer, not accepted: ['If he had practised, he would have won the match.', "If he had practised, he wouldn't have lost. / practiced (US)"]

## r22-024 · B1.2 · gap · b1-cond-rep-1.csv:171

Task: 'I can help you.' → He told me ___.
Key: {"kind": "gap", "accepted": [["he could help me", "that he could help me"]]}
- reader 1: another correct answer, not accepted: [['he was able to help me']]
- reader 1: instruction: One gap needing several words; unclear what to type.
- reader 2: another correct answer, not accepted: [['he can help me'], ["he'd help me"]]
- reader 2: instruction: Gap holds a whole clause; many correct fillings (could/would/can, with or without 'that'). Unclear how learner is marked.

## r22-025 · B1.2 · order · b1-cond-rep-1.csv:183

Task: Put the words in order.
word_cards: help | could | him | asked | the | if | i | with | he | bags
Key: {"kind": "order", "sentence": "he asked if i could help him with the bags", "also": ["i asked if he could help him with the bags"]}
- reader 1: sense: Alternative reads as two different people; strange but grammatical.
- reader 2: sense: Cards give both 'he' and 'i', so a second sentence is grammatical (him = a third person) though less natural.

## r22-028 · B1.2 · gap · b1-cond-rep-1.csv:232

Task: Do you know ___ she lives?
word_cards: where | that | did
Key: {"kind": "gap", "accepted": [["where"]]}
- reader 1: a wrong option that fits: 'that' (Do you know that she lives? = is alive) is grammatical though odd.
- reader 1: instruction: No context: two cards give grammatical sentences.
- reader 2: a wrong option that fits: that
- reader 2: instruction: 'Do you know that she lives?' is correct English (that she lives somewhere), though the meaning changes.

## r22-029 · B1.1 · text · b1-new-1.csv:34

Task: Make it negative with didn't use to: We used to have a car.
Key: {"kind": "text", "accepted": [["We didn't use to have a car.", "We did not use to have a car."]]}
- reader 1: another correct answer, not accepted: ["We didn't used to have a car."]
- reader 1: sense: Nearly identical to task 30.
- reader 2: another correct answer, not accepted: ["We didn't used to have a car.", 'We never used to have a car.', 'We used not to have a car.']
- reader 2: instruction: Names the form didn't use to; answer given away.

## r22-030 · B1.1 · text · b1-new-1.csv:35

Task: Make the sentence negative: She used to play tennis.
Key: {"kind": "text", "accepted": [["She didn't use to play tennis.", "She did not use to play tennis.", "She never used to play tennis."]]}
- reader 1: another correct answer, not accepted: ['She used not to play tennis.', "She didn't used to play tennis."]
- reader 1: instruction: 'negative' allows never/used not to; unclear which form wanted. Near-duplicate of 29.
- reader 2: another correct answer, not accepted: ["She didn't used to play tennis.", 'She used not to play tennis.']
- reader 2: sense: Near-duplicate of r22-029.

## r22-031 · B1.2 · order · b1-new-1.csv:46

Task: Put the words in order.
word_cards: surprise | here | see | what | you | to | lovely | a
Key: {"kind": "order", "sentence": "what a lovely surprise to see you here", "also": []}
- reader 1: level: 'What a lovely surprise' exclamation fine; short for B1.2.

## r22-033 · B1.2 · text · b1-new-2.csv:40

Task: Join the two sentences: I met a man. His dog can open doors.
Key: {"kind": "text", "accepted": [["I met a man whose dog can open doors."]]}
- reader 1: another correct answer, not accepted: ['I met a man with a dog that can open doors.', 'I met a man whose dog could open doors.']
- reader 1: instruction: Does not say 'use whose'; many ways to join. Relative whose is needed to keep exact meaning.
- reader 2: another correct answer, not accepted: ['I met a man whose dog could open doors.', 'I met a man who has a dog that can open doors.', 'I met a man who has a dog which can open doors.', 'I met a man with a dog that can open doors.']
- reader 2: instruction: Does not say which structure (whose / who has a dog); whose is only the expected one.

## r22-036 · B1.1 · gap · b1-new-3.csv:69

Task: Who ___ the last piece of cake? (eat)
Key: {"kind": "gap", "accepted": [["ate"]]}
- reader 1: another correct answer, not accepted: [['has eaten'], ["'s eaten"]]
- reader 2: another correct answer, not accepted: [['has eaten'], ["'s eaten"]]
- reader 2: instruction: 'ate' and 'has eaten' are both correct; no time clue.

## r22-045 · B1.1 · order · b1-new-4.csv:137

Task: Put the words in order.
word_cards: me | the | to | she | explained | problem
Key: {"kind": "order", "sentence": "she explained the problem to me", "also": []}
- reader 1: another correct answer, not accepted: ['she explained to me the problem']
- reader 1: sense: Alternative grammatical but less natural.
- reader 2: another correct answer, not accepted: ['she explained to me the problem']
- reader 2: sense: The second is less natural but grammatical.

## r22-046 · B1.1 · gap · b1-new-4.csv:185

Task: She was ___ after running ten kilometres.
word_cards: tiring | exhausting | exhausted
Key: {"kind": "gap", "accepted": [["exhausted"]]}
- reader 1: level: 'exhausted' is B2-ish vocabulary for B1.1.

## r22-047 · B1.2 · order · b1-new-5.csv:9

Task: Put the words in order.
word_cards: little | i | lovely | found | a | wooden | box
Key: {"kind": "order", "sentence": "i found a lovely little wooden box", "also": []}
- reader 1: level: Adjective order (opinion-size-material) is B2 knowledge; hard for B1.2.

## r22-050 · B1.1 · order · b1-new-5.csv:139

Task: Put the words in order.
word_cards: in | the | fridge | there | was | nothing
Key: {"kind": "order", "sentence": "there was nothing in the fridge", "also": []}
- reader 1: another correct answer, not accepted: ['in the fridge there was nothing']
- reader 1: level: Too easy: A2.
- reader 2: another correct answer, not accepted: ['in the fridge there was nothing']

## r22-054 · B1.1 · order · b1-passives-1.csv:40

Task: Put the words in order.
word_cards: on | stolen | was | while | wallet | the | was | my | train | i
Key: {"kind": "order", "sentence": "my wallet was stolen while i was on the train", "also": ["while i was on the train my wallet was stolen"]}
- reader 2: sense: Two 'was' cards and no comma: the order is clear, fine.

## r22-055 · B1.1 · order · b1-passives-1.csv:147

Task: Put the words in order.
word_cards: be | will | published | results | the | online
Key: {"kind": "order", "sentence": "will the results be published online", "also": ["the results will be published online"]}
- reader 1: level: Easy for B1.
- reader 2: another correct answer, not accepted: ['online the results will be published']
- reader 2: sense: Second is unnatural but grammatical.

## r22-057 · B1.1 · gap · b1-tenses-1.csv:14

Task: He never ___ his phone during a meeting because it ___ rude.
word_cards: uses | is | was | is using
Key: {"kind": "gap", "accepted": [["uses"], ["is"]]}
- reader 1: a wrong option that fits: 'was' in the second gap is grammatically possible but illogical.

## r22-058 · B1.1 · match · b1-tenses-1.csv:29

Task: Match each sentence with its use.
left: The sun rises in the east. | I go to the gym on Tuesdays. | The bus leaves at 6.15. | She works in a bank.
right: a general truth | a permanent situation | a timetable | a habit
Key: {"kind": "match", "pairs": [["The sun rises in the east.", "a general truth"], ["I go to the gym on Tuesdays.", "a habit"], ["The bus leaves at 6.15.", "a timetable"], ["She works in a bank.", "a permanent situation"]]}
- reader 2: sense: Categories overlap.

## r22-063 · B1.1 · gap · b1-tenses-1.csv:61

Task: I ___ my brother at the airport at six, so I can't come to the meeting. (meet)
Key: {"kind": "gap", "accepted": [["am meeting", "'m meeting", "am going to meet"]]}
- reader 2: another correct answer, not accepted: [['will be meeting']]

## r22-065 · B1.1 · text · b1-tenses-1.csv:66

Task: Make a question with *When*: Your parents are visiting you this weekend.
Key: {"kind": "text", "accepted": [["When are your parents visiting you?", "When are your parents visiting?"]]}
- reader 1: answer not accepted: When are your parents visiting you this weekend?
- reader 1: another correct answer, not accepted: ['When are your parents going to visit you this weekend?']
- reader 1: sense: 'this weekend' already answers 'When'; learner must drop or keep it, odd.
- reader 2: answer not accepted: When are your parents visiting you this weekend?
- reader 2: another correct answer, not accepted: ['When are your parents visiting this weekend?', 'When are your parents going to visit you this weekend?', 'When are your parents coming to visit you this weekend?']
- reader 2: sense: 'this weekend' is already in the sentence, so asking 'When' repeats the answer; slightly odd.

## r22-066 · B1.1 · order · b1-tenses-1.csv:85

Task: Put the words in order.
word_cards: so | see | past | he | turning | straight | the | he | didn't | drove | the | sign
Key: {"kind": "order", "sentence": "he didn't see the sign so he drove straight past the turning", "also": []}
- reader 1: another correct answer, not accepted: ["he drove straight past the sign so he didn't see the turning", "he didn't see the turning so he drove straight past the sign"]
- reader 1: sense: Sign/turning are interchangeable; ambiguous logic.
- reader 2: another correct answer, not accepted: ["he didn't see the turning so he drove straight past the sign", "he drove straight past the sign so he didn't see the turning", "he drove straight past the turning so he didn't see the sign"]
- reader 2: instruction: 12 cards, several grammatical orders; expect only one.
- reader 2: level: 12 cards and two 'the' / two 'he' is heavy for B1.1.
- reader 2: sense: Meaning (sign vs turning) ambiguous: sign/turning can swap, 'drove past ... so didn't see' is also logical.

## r22-069 · B1.1 · gap · b1-tenses-1.csv:94

Task: I ___ him at the party, so I didn't say hello. (not / recognise)
Key: {"kind": "gap", "accepted": [["didn't recognise", "did not recognise", "didn't recognize", "did not recognize"]]}
- reader 2: another correct answer, not accepted: [["hadn't recognised"], ["couldn't recognise"]]
- reader 2: instruction: 'hadn't recognised' fits too.

## r22-070 · B1.1 · text · b1-tenses-1.csv:99

Task: Make a question with How long: They stayed in Rome for a week.
Key: {"kind": "text", "accepted": [["How long did they stay in Rome?", "How long did they stay?"]]}
- reader 1: another correct answer, not accepted: ['How long did they stay in Rome for?']
- reader 2: another correct answer, not accepted: ['How long did they stay in Rome for?']

## r22-071 · B1.1 · text · b1-tenses-1.csv:100

Task: Make it negative: He told me the truth.
Key: {"kind": "text", "accepted": [["He didn't tell me the truth.", "He did not tell me the truth."]]}
- reader 1: another correct answer, not accepted: ['He never told me the truth.']
- reader 1: instruction: Several negatives possible (never, nothing).
- reader 2: another correct answer, not accepted: ['He never told me the truth.']

## r22-072 · B1.2 · match · b1-tenses-1.csv:102

Task: Match each past habit with the person.
left: He used to smoke, | She used to live abroad, | We used to argue a lot, | They used to have a dog,
right: but it died. | but she moved back. | but now we get on well. | but he gave it up.
Key: {"kind": "match", "pairs": [["He used to smoke,", "but he gave it up."], ["She used to live abroad,", "but she moved back."], ["We used to argue a lot,", "but now we get on well."], ["They used to have a dog,", "but it died."]]}
- reader 1: instruction: 'with the person' wrong: right column are clauses, not people. 'habit' also: 'live abroad' and 'have a dog' are states.
- reader 2: instruction: 'with the person' is unclear; the task is really matching a clause. Sentences end in a comma.

## r22-073 · B1.2 · order · b1-tenses-1.csv:118

Task: Put the words in order.
word_cards: house | mess | visitors | so | weren't | expecting | was | we | a | the
Key: {"kind": "order", "sentence": "we weren't expecting visitors so the house was a mess", "also": []}
- reader 1: another correct answer, not accepted: ["the house was a mess so we weren't expecting visitors"]
- reader 1: sense: Alternative illogical cause but grammatical.
- reader 2: another correct answer, not accepted: ["the house was a mess so we weren't expecting visitors"]
- reader 2: sense: Second order is grammatical but illogical (cause and result reversed).

## r22-075 · B1.2 · order · b1-tenses-2.csv:8

Task: Put the words in order.
word_cards: time | the | it's | tried | have | first | i | sushi | that
Key: {"kind": "order", "sentence": "it's the first time that i have tried sushi", "also": []}
- reader 2: another correct answer, not accepted: ["it's the first time i have tried that sushi"]
- reader 2: sense: 'that' can be 'that sushi' (demonstrative) or the conjunction; ambiguous.

## r22-077 · B1.1 · match · b1-tenses-2.csv:26

Task: Match each time word with what it tells us.
left: for | since | already | yet
right: until now, in a negative or a question | earlier than expected | the length of time | the starting point
Key: {"kind": "match", "pairs": [["for", "the length of time"], ["since", "the starting point"], ["already", "earlier than expected"], ["yet", "until now, in a negative or a question"]]}
- reader 2: level: 'already' as 'earlier than expected' and 'until now' wording is abstract for B1.1.

## r22-083 · B1.1 · order · b1-tenses-2.csv:107

Task: Put the words in order.
word_cards: train | the | should | leaves | so | at | we | go | seven | now
Key: {"kind": "order", "sentence": "the train leaves at seven so we should go now", "also": []}
- reader 1: another correct answer, not accepted: ['we should go now so the train leaves at seven']
- reader 1: sense: Alternative grammatical but illogical.

## r22-084 · B1.2 · gap · b1-tenses-2.csv:123

Task: Call me when you ___ . (arrive)
Key: {"kind": "gap", "accepted": [["arrive", "have arrived"]]}
- reader 1: another correct answer, not accepted: [['get there'], ['get here']]
- reader 1: level: Very easy for B1.2 (verb given).
- reader 2: another correct answer, not accepted: [['get here']]
- reader 2: instruction: 'arrive' or 'have arrived' both fine; B1.2 with a simple time clause is easy.
- reader 2: level: Easy for B1.2.

## r22-086 · B1.1 · gap · b1-upgrades-1.csv:20

Task: Sorry, I can't find the report. I think I ___ it on the train. (leave)
Key: {"kind": "gap", "accepted": [["have left", "left"]]}
- reader 2: instruction: Past simple and present perfect both fine.

## r22-090 · B1.1 · text · b1-upgrades-1.csv:56

Task: Make it polite: Where is the nearest bank?
Key: {"kind": "text", "accepted": [["Could you tell me where the nearest bank is?", "Can you tell me where the nearest bank is?", "Do you know where the nearest bank is?", "Could you please tell me where the nearest bank is?", "Could you tell me where the nearest bank is, please?", "Can you please tell me where the nearest bank is?", "Would you mind telling me where the nearest bank is?", "Do you happen to know where the nearest bank is?", "I wonder where the nearest bank is.", "I was wondering where the nearest bank is.", "I'd like to know where the nearest bank is.", "Would you tell me where the nearest bank is?"]]}
- reader 1: another correct answer, not accepted: ['Excuse me, where is the nearest bank, please?']
- reader 1: instruction: Does not say how; many polite forms. Doesn't name the target (indirect question).
- reader 2: another correct answer, not accepted: ['Could you possibly tell me where the nearest bank is?']
- reader 2: instruction: Does not say which polite structure; many correct answers. 'Make it polite' is vague.

## r22-093 · B1.2 · gap · compare-past-1.csv:39

Task: We weren't hungry. We ___ lunch. (just / have)
Key: {"kind": "gap", "accepted": [["had just had"]]}
- reader 1: another correct answer, not accepted: [["'d just had"], ['just had']]
- reader 2: another correct answer, not accepted: [["'d just had"], ['have just had']]
- reader 2: instruction: 'have just had' is correct but less natural after 'weren't'.

## r22-094 · B1.2 · gap · compare-past-1.csv:43

Task: Kate ___ just ___ home when I phoned. (get)
Key: {"kind": "gap", "accepted": [["had"], ["got"]]}
- reader 1: another correct answer, not accepted: [['was', 'getting'], ['had', 'gotten']]
- reader 1: instruction: Two verb forms fit the two gaps.
- reader 2: another correct answer, not accepted: [['had', 'gotten'], ['was', 'getting']]
- reader 2: instruction: 'was just getting' also fits; 'gotten' American.

## r22-096 · B1.2 · mcq · comparison-1.csv:46

Task: What is the difference between 'This book is more interesting than that one' and 'This book is as interesting as that one'?
options: Both say exactly the same thing. | The first: one is better; the second: equal. | The first is past; the second is future. | The first: equal; the second: one is better.
Key: {"kind": "mcq", "correct": "The first: one is better; the second: equal.", "wrong": ["The first: equal; the second: one is better.", "Both say exactly the same thing.", "The first is past; the second is future."]}
- reader 1: instruction: Wording 'one is better' unclear; options order/awkward.
- reader 2: sense: 'one is better' is vague (more interesting, not better); options oddly worded.

## r22-097 · B1.2 · mcq · comparison-1.csv:48

Task: Which sentence is correct?
options: My English is gooder than last year. | My English is more good than last year. | My English is better than last year. | My English is the best than last year.
Key: {"kind": "mcq", "correct": "My English is better than last year.", "wrong": ["My English is more good than last year.", "My English is the best than last year.", "My English is gooder than last year."]}
- reader 1: sense: 'than last year' is slightly elliptical (than it was last year).
- reader 2: answer not accepted: better
- the readers disagree

