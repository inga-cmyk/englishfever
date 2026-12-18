# Blind check qmore1: flags for the judge

10 tasks, 2 readers.

## qmore1-001 · A2.1 · match · zz-blind-questions-more-1.csv:2

Task: Match each question with its answer.
left: How are you? | How do you do? | What do you do? | What are you doing?
right: How do you do? Nice to meet you. | I'm a nurse. | I'm cooking dinner. | Fine, thanks. And you?
Key: {"kind": "match", "pairs": [["How are you?", "Fine, thanks. And you?"], ["How do you do?", "How do you do? Nice to meet you."], ["What do you do?", "I'm a nurse."], ["What are you doing?", "I'm cooking dinner."]]}
- reader 1: answer not accepted: How are you? = Fine, thanks. And you? ; How do you do? = How do you do? Nice to meet you. ; What do you do? = I'm a nurse. ; What are you doing? = I'm cooking dinner.
- reader 2: answer not accepted: How are you? = Fine, thanks. And you? ; How do you do? = How do you do? Nice to meet you. ; What do you do? = I'm a nurse. ; What are you doing? = I'm cooking dinner.

## qmore1-002 · A2.1 · mcq · zz-blind-questions-more-1.csv:3

Task: You meet your friend Anna in the street. Choose the best question.
options: Hi Anna! How do you do? | Hi Anna! How you are? | Hi Anna! How are you?
Key: {"kind": "mcq", "correct": "Hi Anna! How are you?", "wrong": ["Hi Anna! How do you do?", "Hi Anna! How you are?"]}
- reader 1: a wrong option that fits: Hi Anna! How do you do? is correct English but formal, for a first meeting; not for a friend

## qmore1-003 · A2.1 · mcq · zz-blind-questions-more-1.csv:4

Task: At a business meeting, a new client says: How do you do? Choose the best answer.
options: How do you do? Nice to meet you. | I do it every day. | I'm a manager.
Key: {"kind": "mcq", "correct": "How do you do? Nice to meet you.", "wrong": ["I'm a manager.", "I do it every day."]}
- reader 1: level: How do you do? as a formal greeting is a stretch for A2 but taught in the set
- reader 2: level: 'How do you do?' is formal and now rare; borderline for A2.1 but taught as a set greeting

## qmore1-004 · A2.1 · gap · zz-blind-questions-more-1.csv:5

Task: A: How ___ (be) your parents? B: They're fine, thanks.
Key: {"kind": "gap", "accepted": [["are"]]}
- reader 1: instruction: no instruction line, only the dialogue (minor)

## qmore1-005 · A2.1 · gap · zz-blind-questions-more-1.csv:6

Task: A: What ___ your sister ___ (do)? B: She's a doctor.
Key: {"kind": "gap", "accepted": [["does"], ["do"]]}
- reader 1: instruction: no instruction line (minor)

## qmore1-007 · A2.1 · mcq · zz-blind-questions-more-1.csv:8

Task: Which question asks about a job?
options: What is she doing? | What does she do? | How is she?
Key: {"kind": "mcq", "correct": "What does she do?", "wrong": ["What is she doing?", "How is she?"]}
- reader 2: a wrong option that fits: What is she doing? (in real usage 'What's she doing these days?' can ask about a job; weak)

## qmore1-010 · A2.1 · text · zz-blind-questions-more-1.csv:11

Task: Make a question with *How*: My grandmother is fine, thanks.
Key: {"kind": "text", "accepted": [["How is your grandmother?", "How's your grandmother?"]]}
- reader 1: another correct answer, not accepted: ["How is she? | How's your grandmother? | How is your grandmother today?"]
- reader 1: instruction: slightly open: other How questions (How old is she?) also fit the instruction
- reader 2: another correct answer, not accepted: ["How is she? | How's your grandmother? | How is your grandmother today? | How is his/her grandmother? (pronoun/viewpoint variants)"]
- reader 2: instruction: Open task: accepts many forms and the speaker's viewpoint (my/your/his/her) is unclear

