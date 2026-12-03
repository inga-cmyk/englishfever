# Blind check art-fix4: flags for the judge

11 tasks, 2 readers.

## art-fix4-001 · C1 · gap · c1-art-gen-1.csv:18

Task: Historians say ___ printing press changed ___ world more than any other invention.
word_cards: a | — | the | the
Key: {"kind": "gap", "accepted": [["the"], ["the"]]}
- reader 1: instruction: No instruction, only the sentence. 'the' is the only duplicated card, so the deck gives away that both gaps take the same word. The same happens in all 11 tasks: the doubled card is always the answer.
- reader 1: sense: Natural, adult. 'a' is a believable distractor for gap 1; '—' is weak but OK. The same generic 'the + invention' point is tested again in 004.
- reader 2: sense: Tests the same rule as art-fix4-004 (generic 'the' + invention, 'changed the world/shape'); near-duplicate in one set. 'a printing press changed the world' is a believable but wrong distractor (it reads as one machine, not the invention); fine.

## art-fix4-002 · C1 · gap · c1-art-gen-1.csv:23

Task: We need to protect ___ environment, or ___ human race won't survive.
word_cards: — | a | the | the | an
Key: {"kind": "gap", "accepted": [["the"], ["the"]]}
- reader 1: instruction: No instruction. The doubled 'the' card points to the answer.
- reader 1: level: 'the environment' and 'the human race' are fixed phrases learned at B1/B2. This is easy for C1.
- reader 1: sense: Natural. 'an' is a believable trap for 'environment'. 'a' fits neither gap and is filler.
- reader 2: level: 'protect the environment' and 'the human race' are fixed B1-B2 collocations; easy for C1.

## art-fix4-003 · C1 · gap · c1-art-gen-1.csv:26

Task: Is there ___ room for one more person in your car?
word_cards: — | a | the
Key: {"kind": "gap", "accepted": [["—"]]}
- reader 1: instruction: No instruction. This is fine for a one-gap task.
- reader 1: sense: Natural. 'a' is a good trap (room = space is uncountable here). 'the' is weak.
- reader 2: sense: Good: 'a room' (bedroom) is a believable trap but makes no sense for a car; 'the room' is ungrammatical here.

## art-fix4-004 · C1 · gap · c1-art-gen-1.csv:27

Task: In the last hundred years, ___ car has changed ___ shape of our cities.
word_cards: — | the | a | the
Key: {"kind": "gap", "accepted": [["the"], ["the"]]}
- reader 1: instruction: No instruction. The doubled 'the' card points to the answer.
- reader 1: sense: Natural. It repeats the generic-'the' point of 001 ('the car' / 'the printing press'). 'a car' is a believable distractor.
- reader 2: sense: Same rule and frame as art-fix4-001 (generic 'the' for an invention + 'changed the ...'); one of the two is redundant. Otherwise natural; 'a car has changed' is a believable wrong option.

## art-fix4-005 · C1 · gap · c1-art-names-1.csv:16

Task: She used to be ___ nurse, and now she's ___ GP with her own practice.
word_cards: an | a | the | a
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 1: a wrong option that fits: 'the' in gap 2 (see other_correct).
- reader 1: instruction: No instruction. The doubled 'a' card points to the answer.
- reader 1: level: 'a' before jobs is A2. Only 'a GP' (consonant sound /dʒiː/) adds anything, and that point is weak. Too easy for C1.
- reader 1: sense: Natural, adult. 'an' is a weak trap: GP does not start with a vowel sound or letter, so few learners would pick it. A sound-based initialism such as 'an MP' or 'an NHS nurse' would make a real trap.
- reader 2: sense: Nurse to GP is an unusual career path (requires full medical training) but believable. 'an' before GP is a good sound-vs-letter trap.

## art-fix4-006 · C1 · gap · c1-art-names-1.csv:18

Task: We've got two Peter Clarks at work. I mean ___ Peter Clark in sales, not ___ one in IT.
word_cards: the | a | the | an
Key: {"kind": "gap", "accepted": [["the"], ["the"]]}
- reader 1: instruction: No instruction. The doubled 'the' card points to the answer.
- reader 1: sense: Natural, adult, logical. Good C1 point ('the' with a proper name to tell two people apart). 'a' is believable for gap 1. 'an' fits neither gap.
- reader 2: sense: Natural. 'an' is only weakly believable (trap 'an one'); 'a Peter Clark' is a good C1 distractor but wrong because the context fixes which one.

## art-fix4-007 · C1 · gap · c1-art-names-1.csv:21

Task: Is that ___ Rolex? It must have cost ___ fortune.
word_cards: a | an | a | —
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 1: instruction: No instruction. The doubled 'a' card points to the answer.
- reader 1: level: 'a Rolex' and 'cost a fortune' are B1 level. Too easy for C1.
- reader 1: sense: Natural. 'an' is a weak trap (Rolex starts with a consonant). '—' is somewhat believable for both gaps.
- reader 2: level: 'cost a fortune' is a fixed phrase and the second gap is easy; 'a Rolex' (brand as countable) is the real C1 point.
- reader 2: sense: 'an' is not a believable trap here (neither Rolex nor fortune starts with a vowel sound); '—' before Rolex is the only plausible distractor.

## art-fix4-008 · B2.2 · gap · c1-art-one-1.csv:17

Task: It's ___ 8-hour flight, so I've downloaded ___ e-book for the trip.
word_cards: an | a | — | an
Key: {"kind": "gap", "accepted": [["an"], ["an"]]}
- reader 1: instruction: No instruction. The doubled 'an' card points to the answer.
- reader 1: sense: Natural. Good sound-based traps: 'a 8-hour' and 'a e-book' are believable. 'I've downloaded e-books' is fine English, but '— e-book' (singular) is wrong, so '—' is a fair distractor.

## art-fix4-009 · B2.2 · gap · c1-art-one-1.csv:21

Task: The minister made ___ U-turn: it was ___ one-off decision, she said.
word_cards: one | an | a | a
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 1: a wrong option that fits: 'one' in gap 1 is grammatical. Also, 'one' is not an article, which does not match the task type.
- reader 1: instruction: No instruction. The doubled 'a' card points to the answer.
- reader 1: sense: The logic is a bit muddled. Calling a U-turn 'a one-off decision' is unclear: does she mean the reversal won't happen again? A clearer frame would be '...a U-turn on fuel tax...' or 'It was a one-off exception, she said'. 'an' is a good trap for 'U-turn' and 'one-off'.
- reader 2: a wrong option that fits: 'one' in gap 1 (grammatical, meaning shift, see other_correct).
- reader 2: sense: Logic slightly strained: calling the U-turn itself 'a one-off decision' is fine as political spin, but a learner may find it confusing. 'an U-turn'/'an one-off' are good letter-vs-sound traps.

## art-fix4-010 · C1 · gap · c1-art-time-1.csv:20

Task: You can contact us by ___ email or by ___ phone.
word_cards: — | an | — | the
Key: {"kind": "gap", "accepted": [["—"], ["—"]]}
- reader 1: instruction: No instruction. The doubled '—' card points to the answer.
- reader 1: level: 'by email', 'by phone' and other 'by + means' phrases are B1. Too easy for C1.
- reader 1: sense: Natural, adult. 'the' is a somewhat believable trap ('by the phone' means next to it). 'an' fits neither gap and is filler.
- reader 2: level: 'by email / by phone' (zero article after 'by' + means of communication) is B1-B2, too easy for C1.
- reader 2: sense: Distractors weak: 'by an email' and 'by the phone' (= next to the phone) are not tempting for a C1 learner.

## art-fix4-011 · C1 · gap · c1-art-time-1.csv:21

Task: My grandparents always went to church at ___ Christmas and at ___ Easter.
word_cards: the | a | — | —
Key: {"kind": "gap", "accepted": [["—"], ["—"]]}
- reader 1: instruction: No instruction. The doubled '—' card points to the answer.
- reader 1: level: 'at Christmas' and 'at Easter' are B1. Easy for C1.
- reader 1: sense: Natural. 'the' is a believable trap. 'a' is not.
- reader 2: level: 'at Christmas / at Easter' is B1-B2, too easy for C1.
- reader 2: sense: 'a' is not a believable trap ('at a Christmas'). The harder zero-article point in the sentence ('went to church') is already supplied.

