# Blind check adj3-instr: flags for the judge

6 tasks, 2 readers.

## adj3-instr-001 · B1.1 · gap · b1-new-5.csv:18

Task: Put all three words in the gap, in the right order: We bought a ___ table. (round / wooden / lovely)
Key: {"kind": "gap", "accepted": [["lovely round wooden"]]}
- reader 1: instruction: Single gap but the generic note says 'several gaps: one answer per gap'; the learner may wonder whether commas (e.g. 'lovely, round wooden') are accepted. Checker should accept/ignore an optional comma after 'lovely'.
- reader 2: another correct answer, not accepted: ['"lovely, round wooden" (comma after the opinion adjective) is sometimes written; less usual, not wrong. No other word order is correct.']
- reader 2: instruction: Not said whether commas are allowed/expected between adjectives; the checker should accept or ignore an optional comma after the opinion word. The note 'several gaps: one answer per gap' does not apply (one gap) and could confuse if shown.

## adj3-instr-002 · B1.1 · gap · b1-new-5.csv:19

Task: Put all three words in the gap, in the right order: He has a ___ car. (German / old / big)
Key: {"kind": "gap", "accepted": [["big old German"]]}
- reader 2: instruction: Same comma question as 001 (no comma is standard here).

## adj3-instr-003 · B1.1 · gap · b1-new-5.csv:20

Task: Put all three words in the gap, in the right order: She wore a ___ dress. (silk / red / long)
Key: {"kind": "gap", "accepted": [["long red silk"]]}
- reader 2: instruction: Same comma question as 001 (no comma is standard here).

## adj3-instr-004 · B1.2 · gap · b1-new-5.csv:21

Task: Put all three words in the gap, in the right order: I found a ___ box. (little / wooden / beautiful)
Key: {"kind": "gap", "accepted": [["beautiful little wooden"]]}
- reader 1: instruction: Optional comma after 'beautiful' should be tolerated.
- reader 2: another correct answer, not accepted: ['"beautiful, little wooden" with a comma is occasionally written; less natural, not wrong.']
- reader 2: instruction: Same comma question as 001.

## adj3-instr-005 · B1.2 · gap · b1-new-5.csv:22

Task: Put all three words in the gap, in the right order: They live in a ___ house. (stone / old / lovely)
Key: {"kind": "gap", "accepted": [["lovely old stone"]]}
- reader 1: instruction: Optional comma after 'lovely' should be tolerated.
- reader 2: another correct answer, not accepted: ['"lovely, old stone" with a comma is sometimes written; less natural, not wrong.']
- reader 2: instruction: Same comma question as 001.

## adj3-instr-006 · B1.2 · gap · b1-new-5.csv:23

Task: Put all three words in the gap, in the right order: He wore a ___ jacket. (leather / brown / old)
Key: {"kind": "gap", "accepted": [["old brown leather"]]}
- reader 2: instruction: Same comma question as 001.
- reader 2: sense: The fixed article before the gap is 'a', but the correct answer starts with 'old', giving the ungrammatical 'a old brown leather jacket' (should be 'an'). The learner cannot fix the article. Change the frame to 'He wore an ___ jacket' (gives the order away) or better use '(his) ___ jacket' / 'He had an... ' or reword so the article is not before the gap, e.g. 'He wore his ___ jacket.'

