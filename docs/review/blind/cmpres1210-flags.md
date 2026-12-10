# Blind check cmpres1210: flags for the judge

3 tasks, 2 readers.

## cmpres1210-001 · A2.1 · gap · cmp-pres-1.csv:2

Task: Shh! The baby ___. She always ___ after lunch. (sleep / sleep)
Key: {"kind": "gap", "accepted": [["is sleeping", "'s sleeping"], ["sleeps"]]}
- reader 1: instruction: Fine; 'Shh!' and 'always' signal the tenses. Both given verbs are identical, so the hint carries no information (acceptable). Accept the contraction 's sleeping.
- reader 2: instruction: Both gaps share the same verb with no form given; fine. 'Shh!' signals the continuous. Only the contraction 's sleeping is a variant in a typed gap.

## cmpres1210-002 · A2.2 · mcq · cmp-pres-1.csv:3

Task: Choose the correct option: Can you say it again, please? I don't ___ you.
options: understanding | understood | understands | understand
Key: {"kind": "mcq", "correct": "understand", "wrong": ["understanding", "understood", "understands"]}
- reader 1: level: Slightly easy for A2.2 (basic do-support), acceptable.

## cmpres1210-003 · A2.2 · gap · cmp-pres-1.csv:4

Task: A: What ___ you ___? B: I'm a nurse. I work at the children's hospital. (do / do)
Key: {"kind": "gap", "accepted": [["do"], ["do"]]}
- reader 1: instruction: Hint (do / do) is identical and gives no help; fine. Task is basic 'What do you do?', unambiguous.
- reader 1: level: Slightly easy for A2.2, a set phrase.

