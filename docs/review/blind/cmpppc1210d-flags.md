# Blind check cmpppc1210d: flags for the judge

7 tasks, 2 readers.

## cmpppc1210d-001 · B2.1 · gap · cmp-ppc-1.csv:15

Task: I ___ you since nine o'clock, and I ___ you six times! Why don't you answer? (call / call)
Key: {"kind": "gap", "accepted": [["'ve been calling", "have been calling"], ["'ve called", "have called"]]}
- reader 2: answer not accepted: have been calling; have called
- reader 2: another correct answer, not accepted: ["Contractions 've been calling / 've called. Second gap: 'have called' only (six times = count); 'have been calling' also grammatical but less natural with a number. First gap: 'have been calling' (since + ongoing); 'have called' is also acceptable but less natural."]
- reader 2: instruction: The verb hint '(call / call)' is the same verb twice, which hides that the two forms differ; fine but a bit odd. Does not give the answer away.
- the readers disagree

## cmpppc1210d-002 · B2.1 · gap · cmp-ppc-1.csv:16

Task: Since I lost my job, I ___ with my parents. It's only until I find a new one. (live)
Key: {"kind": "gap", "accepted": [["'ve been living", "have been living", "'ve lived", "have lived"]]}
- reader 1: another correct answer, not accepted: ['have lived (correct, less natural for a temporary situation)']
- reader 2: another correct answer, not accepted: ["'ve been living; 'have lived' is also correct English (live is a state verb, 'since' + present perfect simple works), only slightly less natural for a temporary situation."]
- reader 2: instruction: 'It's only until I find a new one' signals temporariness, which pushes toward 'been living' but does not rule out 'have lived'.

## cmpppc1210d-003 · B2.1 · mcq · cmp-ppc-1.csv:17

Task: Choose the correct option: Sorry about the mess. I ___ the cupboards, and I haven't finished yet.
options: 've cleared out | cleared out | 've been clearing out
Key: {"kind": "mcq", "correct": "'ve been clearing out", "wrong": ["'ve cleared out", "cleared out"]}
- reader 1: a wrong option that fits: 've cleared out: grammatically possible but conflicts with 'haven't finished yet' (less fitting; some would accept it)
- reader 2: a wrong option that fits: 've cleared out: grammatical English and could fit (I've cleared out some cupboards, not all yet), but it is much less natural with 'haven't finished yet'. Judge should decide whether it counts as wrong.

## cmpppc1210d-004 · B2.1 · gap · cmp-ppc-1.csv:18

Task: The company ___ its prices three times this year, and customers ___ about it for months. (raise / complain)
Key: {"kind": "gap", "accepted": [["'s raised", "has raised"], ["'ve been complaining", "have been complaining"]]}
- reader 1: another correct answer, not accepted: ['has raised / have complained']
- reader 2: answer not accepted: has raised; have been complaining
- reader 2: another correct answer, not accepted: ["First gap: 'has raised' only ('three times' counts). Second gap: 'have complained' is also correct (customers have complained about it for months), only slightly less natural; 'have been complaining' is best."]
- the readers disagree

## cmpppc1210d-006 · B2.1 · order · cmp-ppc-1.csv:20

Task: Put the words in order.
word_cards: long | how | drive | have | you | learning | been | to
Key: {"kind": "order", "sentence": "how long have you been learning to drive", "also": []}
- reader 2: instruction: No capital letter or question mark on the cards: the learner cannot tell where the sentence starts, but 'how' is the only possible start.

## cmpppc1210d-007 · B2.1 · gap · cmp-ppc-1.csv:21

Task: I ___ about what you said yesterday, and I think you're right. (think)
Key: {"kind": "gap", "accepted": [["'ve been thinking", "have been thinking", "'ve thought", "have thought"]]}
- reader 1: another correct answer, not accepted: ["thought (past simple is correct English for 'yesterday'); have thought; 'm thinking is not right"]
- reader 1: instruction: Not clear whether the learner should use present perfect or past: 'yesterday' allows past simple 'thought', so the gap has two natural answers.
- reader 2: another correct answer, not accepted: ["'ve been thinking; 'was thinking' and 'thought' (I thought about what you said yesterday) are also correct English; 'have thought' is possible but less natural. The hint (think) allows all of these."]
- reader 2: instruction: Nothing in the sentence forces the present perfect continuous: 'yesterday' + 'and I think you're right' fits simple past or past continuous equally well. The task looks ambiguous for the target tense.

