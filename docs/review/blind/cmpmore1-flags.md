# Blind check cmpmore1: flags for the judge

54 tasks, 2 readers.

## cmpmore1-002 · A2.1 · mcq · zz-blind-cmp-more-1.csv:3

Task: Choose the correct option: My dad ___ coffee. He only drinks tea.
options: isn't drinking | doesn't drink | didn't drink
Key: {"kind": "mcq", "correct": "doesn't drink", "wrong": ["isn't drinking", "didn't drink"]}
- reader 2: a wrong option that fits: isn't drinking (weakly: not drinking it right now)
- reader 2: sense: 'isn't drinking' is a near-fit; 'only drinks tea' is the only cue

## cmpmore1-003 · A2.1 · mcq · zz-blind-cmp-more-1.csv:4

Task: Which sentence is correct?
options: Sorry, I can't talk now. I driving. | Sorry, I can't talk now. I am drive. | Sorry, I can't talk now. I'm driving.
Key: {"kind": "mcq", "correct": "Sorry, I can't talk now. I'm driving.", "wrong": ["Sorry, I can't talk now. I driving.", "Sorry, I can't talk now. I am drive."]}
- reader 1: answer not accepted: I'm driving.
- the readers disagree

## cmpmore1-005 · A2.1 · mcq · zz-blind-cmp-more-1.csv:6

Task: Which sentence has a mistake?
options: She works in a bank. | She is working in a bank every day. | She works every day. | She is working at home today.
Key: {"kind": "mcq", "correct": "She is working in a bank every day.", "wrong": ["She works in a bank.", "She is working at home today.", "She works every day."]}
- reader 2: sense: 'She is working in a bank every day' can be fine for a temporary job; mistake is arguable

## cmpmore1-007 · A2.1 · gap · zz-blind-cmp-more-1.csv:8

Task: It's eight o'clock. Tom ___ (have) breakfast now. He always ___ (eat) at eight.
Key: {"kind": "gap", "accepted": [["is having", "'s having"], ["eats"]]}
- reader 2: another correct answer, not accepted: ["'s having / eats | is having / has (weak)"]

## cmpmore1-012 · A2.1 · gap · zz-blind-cmp-more-1.csv:13

Task: A: What ___ you ___? B: A letter to my grandma.
word_cards: writing | are | do | write
Key: {"kind": "gap", "accepted": [["are"], ["writing"]]}
- reader 1: a wrong option that fits: do + write (What do you write? is grammatical, but habitual and odd with the answer)
- reader 2: a wrong option that fits: do / write (weakly)

## cmpmore1-015 · A2.1 · match · zz-blind-cmp-more-1.csv:16

Task: Match each sentence with its meaning.
left: Tom plays the guitar. | Tom is playing the guitar. | Anna drives to work. | Anna is driving to work.
right: He can do it. It's his hobby. | Listen! You can hear him. | That is how she gets there every day. | She is in her car at this moment.
Key: {"kind": "match", "pairs": [["Tom plays the guitar.", "He can do it. It's his hobby."], ["Tom is playing the guitar.", "Listen! You can hear him."], ["Anna drives to work.", "That is how she gets there every day."], ["Anna is driving to work.", "She is in her car at this moment."]]}
- reader 1: answer not accepted: Tom plays the guitar = He can do it. It's his hobby. ; Tom is playing the guitar = Listen! You can hear him. ; Anna drives to work = That is how she gets there every day. ; Anna is driving to work = She is in her car at this moment.
- reader 2: answer not accepted: Tom plays the guitar. = He can do it. It's his hobby. ; Tom is playing the guitar. = Listen! You can hear him. ; Anna drives to work. = That is how she gets there every day. ; Anna is driving to work. = She is in her car at this moment.

## cmpmore1-016 · A2.1 · match · zz-blind-cmp-more-1.csv:17

Task: Match each question with its answer.
left: What do you do? | What are you doing? | Where do you live? | Where are you going?
right: In a small town near Riga. | I'm making a cake. | I'm a teacher. | To the shop. I need bread.
Key: {"kind": "match", "pairs": [["What do you do?", "I'm a teacher."], ["What are you doing?", "I'm making a cake."], ["Where do you live?", "In a small town near Riga."], ["Where are you going?", "To the shop. I need bread."]]}
- reader 1: answer not accepted: What do you do? = I'm a teacher. ; What are you doing? = I'm making a cake. ; Where do you live? = In a small town near Riga. ; Where are you going? = To the shop. I need bread.
- reader 2: answer not accepted: What do you do? = I'm a teacher. ; What are you doing? = I'm making a cake. ; Where do you live? = In a small town near Riga. ; Where are you going? = To the shop. I need bread.

## cmpmore1-017 · A2.1 · text · zz-blind-cmp-more-1.csv:18

Task: Make a question: Your brother works at night.
Key: {"kind": "text", "accepted": [["Does your brother work at night?"]]}
- reader 1: another correct answer, not accepted: ["Doesn't your brother work at night? | Is your brother working at night? | Where/When does your brother work? (any wh-question)"]
- reader 1: instruction: 'Make a question' does not say which kind (yes/no question expected); many different questions are possible.
- reader 2: another correct answer, not accepted: ['Does your brother work nights?']

## cmpmore1-018 · A2.1 · text · zz-blind-cmp-more-1.csv:19

Task: Correct the mistake: Look! The bus comes.
Key: {"kind": "text", "accepted": [["Look! The bus is coming.", "Look, the bus is coming."]]}
- reader 1: another correct answer, not accepted: ["Look! The bus's coming."]

## cmpmore1-019 · A2.1 · text · zz-blind-cmp-more-1.csv:20

Task: Correct the mistake: We are having lunch at one o'clock every day.
Key: {"kind": "text", "accepted": [["We have lunch at one o'clock every day.", "Every day we have lunch at one o'clock."]]}
- reader 1: another correct answer, not accepted: ["We are having lunch at one o'clock today. (changing every day to today)"]
- reader 1: instruction: Does not say which part to change; either the verb or 'every day' can be corrected.
- reader 2: sense: 'We are having lunch at one o'clock every day' could be read as an arrangement; mistake is slightly arguable

## cmpmore1-021 · A2.1 · order · zz-blind-cmp-more-1.csv:22

Task: Put the words in order.
word_cards: work | my | doesn't | brother | Saturdays | on
Key: {"kind": "order", "sentence": "my brother doesn't work on Saturdays", "also": ["on Saturdays my brother doesn't work"]}
- reader 2: sense: Two word orders are possible; capital letter ambiguity

## cmpmore1-028 · B1.1 · gap · zz-blind-cmp-more-1.csv:29

Task: We ___ (move) here in 2019, and we ___ (live) here since then.
Key: {"kind": "gap", "accepted": [["moved"], ["have lived", "'ve lived", "have been living", "'ve been living"]]}
- reader 1: another correct answer, not accepted: ["moved / 've lived | moved / have been living"]
- reader 2: another correct answer, not accepted: ["moved / 've lived | moved / have been living | moved / 've been living"]

## cmpmore1-029 · B1.1 · gap · zz-blind-cmp-more-1.csv:30

Task: ___ you ___ (see) the new Bond film yet? I ___ (watch) it on Saturday.
Key: {"kind": "gap", "accepted": [["Have"], ["seen"], ["watched"]]}
- reader 1: another correct answer, not accepted: ['Did / see / watched (American)']
- reader 2: another correct answer, not accepted: ["Did / see / watched (American) | Have / seen / am watching or 'm watching (Saturday read as future)"]
- reader 2: instruction: 'on Saturday' could be past or future; 'watch' gap is open to 'watched' or 'am watching'
- reader 2: sense: Time of Saturday is unclear, so the past and the future reading both fit

## cmpmore1-030 · B1.1 · gap · zz-blind-cmp-more-1.csv:31

Task: My grandmother ___ (never / use) a smartphone, but last week she ___ (send) me her first text message.
Key: {"kind": "gap", "accepted": [["has never used", "'s never used"], ["sent"]]}
- reader 1: level: Sentence is long (about 20 words) for B1.1.

## cmpmore1-034 · B1.1 · match · zz-blind-cmp-more-1.csv:35

Task: Match each sentence with its meaning.
left: I've lived in Riga for ten years. | I lived in Riga for ten years. | Have you seen Tom this morning? | Did you see Tom this morning?
right: It is evening now. | I still live there. | It is still morning. | Now I live somewhere else.
Key: {"kind": "match", "pairs": [["I've lived in Riga for ten years.", "I still live there."], ["I lived in Riga for ten years.", "Now I live somewhere else."], ["Have you seen Tom this morning?", "It is still morning."], ["Did you see Tom this morning?", "It is evening now."]]}
- reader 1: answer not accepted: I've lived in Riga for ten years. = I still live there. ; I lived in Riga for ten years. = Now I live somewhere else. ; Have you seen Tom this morning? = It is still morning. ; Did you see Tom this morning? = It is evening now.
- reader 1: a wrong option that fits: Did you see Tom this morning? also fits 'It is still morning' (past simple is possible in the morning too)
- reader 1: sense: 'Did you see Tom this morning?' does not force evening; the pair is only fixed by elimination.
- reader 2: answer not accepted: I've lived in Riga for ten years. = I still live there. ; I lived in Riga for ten years. = Now I live somewhere else. ; Have you seen Tom this morning? = It is still morning. ; Did you see Tom this morning? = It is evening now.
- reader 2: sense: 'Did you see Tom this morning?' is also natural while it is still morning (esp. American); the pair is only a tendency

## cmpmore1-035 · B1.1 · match · zz-blind-cmp-more-1.csv:36

Task: Match each question with its answer.
left: Have you ever been to London? | When did you go to London? | How long have you lived here? | How long did you live there?
right: Yes, twice. | About five years. | In 2019. | Since I was a child.
Key: {"kind": "match", "pairs": [["Have you ever been to London?", "Yes, twice."], ["When did you go to London?", "In 2019."], ["How long have you lived here?", "Since I was a child."], ["How long did you live there?", "About five years."]]}
- reader 1: answer not accepted: Have you ever been to London? = Yes, twice. ; When did you go to London? = In 2019. ; How long have you lived here? = Since I was a child. ; How long did you live there? = About five years.
- reader 1: a wrong option that fits: About five years also fits 'How long have you lived here?' (solved only by elimination)
- reader 2: answer not accepted: Have you ever been to London? = Yes, twice. ; When did you go to London? = In 2019. ; How long have you lived here? = Since I was a child. ; How long did you live there? = About five years.
- reader 2: sense: 'How long have you lived here? = About five years' also fits, so it is solved only by elimination

## cmpmore1-036 · B1.1 · text · zz-blind-cmp-more-1.csv:37

Task: Correct the mistake: Sorry, I can't come to the party. I have broken my leg last week.
Key: {"kind": "text", "accepted": [["Sorry, I can't come to the party. I broke my leg last week."]]}
- reader 1: another correct answer, not accepted: ["Sorry, I can't come to the party. I have broken my leg. (dropping last week)"]
- reader 1: instruction: Does not say which part to change; removing 'last week' is also a correction.

## cmpmore1-037 · B1.1 · text · zz-blind-cmp-more-1.csv:38

Task: Rewrite in one sentence with *since*: I started learning English in 2020. I'm still learning it.
Key: {"kind": "text", "accepted": [["I have been learning English since 2020.", "I've been learning English since 2020.", "I have learned English since 2020.", "I've learned English since 2020.", "I have learnt English since 2020.", "I've learnt English since 2020."]]}
- reader 1: another correct answer, not accepted: ["I've been learning English since 2020. | I have learned English since 2020. | I've learned English since 2020."]
- reader 2: another correct answer, not accepted: ["I've been learning English since 2020. | I have learned English since 2020. | I've learned English since 2020."]

## cmpmore1-040 · B2.1 · mcq · zz-blind-cmp-more-1.csv:41

Task: Choose the correct option: You look exhausted. ___ all night?
options: Had you been working | Have you been working | Have you worked
Key: {"kind": "mcq", "correct": "Have you been working", "wrong": ["Have you worked", "Had you been working"]}
- reader 1: a wrong option that fits: Have you worked (grammatical, 'Have you worked all night?' is possible, only less natural)
- reader 2: a wrong option that fits: Have you worked (grammatical, less natural)

## cmpmore1-042 · B2.1 · mcq · zz-blind-cmp-more-1.csv:43

Task: Which sentence is NOT correct?
options: She's been writing her third book for a year. | She's written three books. | She's been writing since she was a teenager. | She's been writing three books.
Key: {"kind": "mcq", "correct": "She's been writing three books.", "wrong": ["She's written three books.", "She's been writing her third book for a year.", "She's been writing since she was a teenager."]}
- reader 1: sense: 'She's been writing three books' can be correct (working on three books at once or over time), so the odd one out is not clearly wrong.

## cmpmore1-044 · B2.1 · gap · zz-blind-cmp-more-1.csv:45

Task: I ___ (try) to call the bank all morning, but nobody ___ (answer) yet.
Key: {"kind": "gap", "accepted": [["have been trying", "'ve been trying"], ["has answered", "'s answered"]]}
- reader 1: another correct answer, not accepted: ["'ve been trying / has answered | have tried / has answered"]
- reader 2: another correct answer, not accepted: ["'ve been trying / has answered | have tried / has answered | 've been trying / has not answered (n/a)"]

## cmpmore1-045 · B2.1 · gap · zz-blind-cmp-more-1.csv:46

Task: Our team ___ (work) on this project since January, and so far we ___ (complete) two of the four stages.
Key: {"kind": "gap", "accepted": [["has been working", "'s been working"], ["have completed", "'ve completed"]]}
- reader 1: answer not accepted: has been working / has completed
- reader 1: another correct answer, not accepted: ["have been working / have completed (team as plural, BrE) | has worked / has completed | 's been working / 's completed"]
- reader 2: another correct answer, not accepted: ["has worked / have completed | 's been working / 've completed"]
- reader 2: sense: 'has worked' and 'has been working' both fit
- the readers disagree

## cmpmore1-046 · B2.1 · gap · zz-blind-cmp-more-1.csv:47

Task: How many times ___ you ___ (check) your phone this morning?
Key: {"kind": "gap", "accepted": [["have"], ["checked"]]}
- reader 1: another correct answer, not accepted: ['have / been checking (less natural)']

## cmpmore1-049 · B2.1 · match · zz-blind-cmp-more-1.csv:50

Task: Match each sentence with its meaning.
left: I've read your report. | I've been reading your report. | She's been living abroad for a few months. | She's lived abroad for most of her life.
right: It is a long, settled situation. | I haven't got to the end yet. | I can give you my comments now. | It may not be permanent.
Key: {"kind": "match", "pairs": [["I've read your report.", "I can give you my comments now."], ["I've been reading your report.", "I haven't got to the end yet."], ["She's been living abroad for a few months.", "It may not be permanent."], ["She's lived abroad for most of her life.", "It is a long, settled situation."]]}
- reader 1: answer not accepted: I've read your report. = I can give you my comments now. ; I've been reading your report. = I haven't got to the end yet. ; She's been living abroad for a few months. = It may not be permanent. ; She's lived abroad for most of her life. = It is a long, settled situation.
- reader 2: answer not accepted: I've read your report. = I can give you my comments now. ; I've been reading your report. = I haven't got to the end yet. ; She's been living abroad for a few months. = It may not be permanent. ; She's lived abroad for most of her life. = It is a long, settled situation.

## cmpmore1-050 · B2.1 · match · zz-blind-cmp-more-1.csv:51

Task: Match each question with its answer.
left: How long have you been waiting? | How many interviews have you had? | What have you been doing? | What have you done to your hair?
right: About twenty minutes. | Just tidying up the kitchen. | Three so far. | I've had it cut.
Key: {"kind": "match", "pairs": [["How long have you been waiting?", "About twenty minutes."], ["How many interviews have you had?", "Three so far."], ["What have you been doing?", "Just tidying up the kitchen."], ["What have you done to your hair?", "I've had it cut."]]}
- reader 1: answer not accepted: How long have you been waiting? = About twenty minutes. ; How many interviews have you had? = Three so far. ; What have you been doing? = Just tidying up the kitchen. ; What have you done to your hair? = I've had it cut.
- reader 2: answer not accepted: How long have you been waiting? = About twenty minutes. ; How many interviews have you had? = Three so far. ; What have you been doing? = Just tidying up the kitchen. ; What have you done to your hair? = I've had it cut.

## cmpmore1-051 · B2.1 · text · zz-blind-cmp-more-1.csv:52

Task: Correct the mistake: I've been owning this car for ten years.
Key: {"kind": "text", "accepted": [["I've had this car for ten years.", "I have had this car for ten years.", "I've owned this car for ten years.", "I have owned this car for ten years."]]}
- reader 1: another correct answer, not accepted: ["I have owned this car for ten years. | I've had this car for ten years. | I have had this car for ten years."]
- reader 2: another correct answer, not accepted: ["I have owned this car for ten years. | I've had this car for ten years. | I have had this car for ten years."]

## cmpmore1-052 · B2.1 · text · zz-blind-cmp-more-1.csv:53

Task: Rewrite in one sentence with *for*: It started raining three hours ago. It's still raining.
Key: {"kind": "text", "accepted": [["It has been raining for three hours.", "It's been raining for three hours."]]}
- reader 1: another correct answer, not accepted: ["It's been raining for three hours. | It has rained for three hours."]
- reader 2: another correct answer, not accepted: ["It's been raining for three hours. | It has rained for three hours (less natural)"]

## cmpmore1-053 · B2.1 · text · zz-blind-cmp-more-1.csv:54

Task: Correct the mistake in this email: Dear Ms Lee, I have been sending you three emails this week, but I have not received a reply.
Key: {"kind": "text", "accepted": [["Dear Ms Lee, I have sent you three emails this week, but I have not received a reply.", "Dear Ms Lee, I've sent you three emails this week, but I have not received a reply.", "I have sent", "I've sent"]]}
- reader 1: another correct answer, not accepted: ['I sent you three emails this week... (past simple) | I have been sending you emails this week... (changing three)']
- reader 1: instruction: Unclear whether to retype 'Dear Ms Lee,'; more than one fix works (present perfect simple, past simple, or continuous without number).
- reader 2: another correct answer, not accepted: ['I sent you three emails this week, but I have not received a reply.']
- reader 2: instruction: 'Correct the mistake in this email' - the learner must retype the whole sentence; the mistake is only the verb, but the instruction does not say which part

