# Blind check r22c: flags for the judge

4 tasks, 2 readers.

## r22c-001 · B1.2 · gap · built-in

Task: Be careful! You ___ off that chair! (fall)
Key: {"kind": "gap", "accepted": [["are going to fall", "'re going to fall", "will fall", "'ll fall", "might fall", "could fall", "may fall"]]}
- reader 1: another correct answer, not accepted: [['are about to fall']]
- reader 1: instruction: No tense or form cue: 'going to', 'will', 'might', 'could' all fit 'Be careful!'; the learner cannot know which is wanted. Needs a cue (e.g. use going to).
- reader 2: another correct answer, not accepted: [['are about to fall']]
- reader 2: instruction: Open gap with only (fall): will/might/could/going to all correct; no cue for one form, so many valid answers and a learner typing 'will fall' may be marked wrong. Needs a cue (e.g. 'use going to').
- reader 2: sense: Prediction from evidence favours going to, but will/might are also natural.

## r22c-002 · B1.1 · text · b1-tenses-1.csv:66

Task: Make a question with *When*: Your parents are visiting you on Saturday.
Key: {"kind": "text", "accepted": [["When are your parents visiting you?", "When are your parents visiting?", "When are your parents going to visit you?", "When are your parents going to visit?", "When are your parents coming to visit you?", "When are your parents coming?", "When are your parents coming to visit?"]]}
- reader 1: another correct answer, not accepted: ['When will your parents visit you?', 'When are your parents visiting you on Saturday?', 'When do your parents visit you?']
- reader 1: instruction: The answer to 'When' (on Saturday) is already in the prompt; learner must drop or keep 'on Saturday' (keeping it is odd but accepted?). Unclear whether to keep it. Also several tenses are possible.
- reader 1: sense: A 'When' question whose answer is in the given sentence is illogical.
- reader 2: another correct answer, not accepted: ['When will your parents visit you?', 'When do your parents visit you? (changes meaning, less natural)']
- reader 2: instruction: Unclear whether 'on Saturday' stays in the question; 'When ... on Saturday?' is odd. The sentence already contains the answer to When, so the task is slightly illogical. Also tense choice (present continuous/going to/will) is open.
- reader 2: sense: Asking 'When' about a time already given is illogical; better to ask about a sentence with the time marked (e.g. underlined).

## r22c-003 · B1.1 · text · b1-tenses-1.csv:99

Task: Make a question with How long: They stayed in Rome for a week.
Key: {"kind": "text", "accepted": [["How long did they stay in Rome?", "How long did they stay?", "How long did they stay in Rome for?", "How long did they stay for?", "How long did they stay there?", "How long did they stay there for?"]]}
- reader 1: another correct answer, not accepted: ['How long were they in Rome?']
- reader 1: instruction: Should say whether to keep 'for a week' (it must be dropped); 'How long were they in Rome?' is also correct.
- reader 2: another correct answer, not accepted: ['How long were they in Rome?', 'How long were they in Rome for?']
- reader 2: instruction: Does not say to drop 'for a week'; mild ambiguity. 'How long' is given, so only do-support is tested: fairly easy for B1.1 but acceptable.

## r22c-004 · B1.2 · mcq · comparison-1.csv:46

Task: What is the difference between 'This book is more interesting than that one' and 'This book is as interesting as that one'?
options: The first: they are equal. The second: one book is more interesting. | Both say exactly the same thing. | The first: one book is more interesting. The second: that book is not as interesting. | The first: one book is more interesting. The second: they are equal.
Key: {"kind": "mcq", "correct": "The first: one book is more interesting. The second: they are equal.", "wrong": ["The first: they are equal. The second: one book is more interesting.", "Both say exactly the same thing.", "The first: one book is more interesting. The second: that book is not as interesting."]}
- reader 1: level: Comparatives and as...as are A2 points; easy for B1.2.
- reader 1: sense: Option 3 second half ('that book is not as interesting') is wrong for 'as...as' but sounds half-plausible; option 1 is just the correct one swapped, so the distractors are weak.
- reader 2: level: Quite easy for B1.2 (basic comparatives).
- reader 2: sense: Option 3 second half ('not as interesting') is a believable but wrong reading; options 1 and 4 are mirror images, fine.

