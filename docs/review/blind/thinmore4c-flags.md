# Blind check thinmore4c: flags for the judge

2 tasks, 2 readers.

## thinmore4c-006 · B1.1 · order · thin-more-4.csv:25

Task: Put the words in order.
word_cards: the | bought | lamp | a | was | lamp | rug | but | I | a | and | broken
Key: {"kind": "order", "sentence": "I bought a lamp and a rug but the lamp was broken", "also": ["I bought a rug and a lamp but the lamp was broken"]}
- reader 1: another correct answer, not accepted: ['I bought a rug and a lamp, but the lamp was broken. | The lamp was broken, but I bought a lamp and a rug. | The lamp was broken, but I bought a rug and a lamp.']
- reader 1: instruction: Does not say whether capitals and the full stop are needed; the cards are all lower case except 'I', so the learner may start with a lower-case word. Otherwise clear.
- reader 2: another correct answer, not accepted: ['I bought a rug and a lamp, but the lamp was broken. | The lamp was broken, but I bought a lamp and a rug. | The lamp was broken, but I bought a rug and a lamp. | A rug and a lamp I bought, but the lamp was broken. (less natural: fronted object)']
- reader 2: instruction: Put the words in order gives no context, no sign of how many sentences to make, and no cue on capital letter or full stop, so the learner cannot tell what a correct result looks like. Because the two lamp cards and the two a cards allow several sentences, the task has no single answer the learner could be expected to find; the instruction should say it wants one sentence, or give the first word.

## thinmore4c-008 · B1.2 · gap · thin-more-4.csv:35

Task: Complete the comparison: The ___ (early) you start, the sooner you finish.
Key: {"kind": "gap", "accepted": [["earlier"]]}
- reader 1: instruction: Mild: the second clause ('the sooner') shows the 'the + comparative, the + comparative' pattern, so the learner only has to copy the form. The answer is still not given away because 'early' must change to 'earlier'. 'Complete the comparison' may be vague for a learner who does not know the word 'comparison'.
- reader 2: instruction: Complete the comparison names the form (comparative) and the second clause already shows the pattern the sooner, so the learner only has to copy the structure and form the word from early. This is a hint that gives the answer away. The brief label comparison would be enough if the second clause were removed or the task asked for the comparative of early.
- reader 2: level: The sentence is only 8 words, which is below the B1 length of about 10 to 16 words, although it has two clauses and the grammar (the + comparative, the + comparative) fits B1.2. The short length is acceptable but the item is closer to A2 in size.

