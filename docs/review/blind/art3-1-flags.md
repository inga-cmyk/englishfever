# Blind check art3-1: flags for the judge

27 tasks, 2 readers.

## art3-1-001 · C1 · mcq · zz-blind-c1-art-names-1.csv:2

Task: Which sentence has a mistake?
options: He was elected mayor in 2022. | There's a Ms Patel waiting at reception. | The Wilsons are coming for dinner on Friday. | She has taken on the position of the Head of Marketing.
Key: {"kind": "mcq", "correct": "She has taken on the position of the Head of Marketing.", "wrong": ["He was elected mayor in 2022.", "There's a Ms Patel waiting at reception.", "The Wilsons are coming for dinner on Friday."]}
- reader 2: instruction: Same point as art3-1-013 (position of the Head of X); near-duplicate.

## art3-1-002 · C1 · mcq · zz-blind-c1-art-names-1.csv:3

Task: Choose the correct option: She's ___ project manager at a big IT firm. They have about twenty.
options: the | — | a
Key: {"kind": "mcq", "correct": "a", "wrong": ["the", "—"]}
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance. 'They have about twenty' makes it trivial.
- reader 2: level: Could a B1 learner solve it? Yes: a + job is B1; the 'about twenty' sentence makes it trivial.
- reader 2: sense: 'They have about twenty.' is clumsy (they = the firm?); 'The firm has about twenty of them' would be clearer.

## art3-1-003 · C1 · mcq · zz-blind-c1-art-names-1.csv:4

Task: Choose the correct option: You met Paul McCartney? Not ___ Paul McCartney, surely?
options: the | an | a
Key: {"kind": "mcq", "correct": "the", "wrong": ["a", "an"]}
- reader 2: sense: 'an' is not a believable option (no vowel sound follows).

## art3-1-005 · C1 · mcq · zz-blind-c1-art-names-1.csv:6

Task: Choose the correct option: We've bought ___ second-hand Volvo, and it runs perfectly.
options: — | a | the
Key: {"kind": "mcq", "correct": "a", "wrong": ["the", "—"]}
- reader 1: a wrong option that fits: 'the' fits if the Volvo was mentioned before (We've bought the second-hand Volvo [we looked at]); no context excludes it.
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance.
- reader 2: level: Not C1: plain a + singular countable noun after 'bought'; a B1 (even A2) learner gets it. The brand-name point adds nothing.

## art3-1-009 · C1 · gap · zz-blind-c1-art-names-1.csv:10

Task: Write *a*, *an* or *the*: ___ Johnsons next door have three dogs and no fence.
Key: {"kind": "gap", "accepted": [["The"]]}
- reader 1: level: B1: 'the' + family plural is taught at B1.
- reader 2: level: 'The Johnsons' (family) is B1 knowledge; easy for C1.

## art3-1-011 · C1 · gap · zz-blind-c1-art-names-1.csv:12

Task: Write *a*, *an* or *the*: Is it really ___ Van Gogh? It looks like a print to me.
Key: {"kind": "gap", "accepted": [["a"]]}
- reader 1: a wrong option that fits: 'the' possible if a specific known painting is meant (Is it really the Van Gogh [that was stolen]?); weak, context mostly excludes it.
- reader 2: another correct answer, not accepted: [['the']]
- reader 2: instruction: 'Is it really the Van Gogh?' (the painting we were told about) is also possible; marginal without prior mention, but defensible.

## art3-1-013 · C1 · text · zz-blind-c1-art-names-1.csv:14

Task: Correct the sentence: She has been offered the position of the Head of Sales.
Key: {"kind": "text", "accepted": [["She has been offered the position of Head of Sales.", "She's been offered the position of Head of Sales."]]}
- reader 1: another correct answer, not accepted: ['She has been offered the position of head of Sales / head of sales.', 'She has been offered the Head of Sales position.']
- reader 1: sense: Same point and almost the same sentence as 001 option 4 (position of the Head of ...); duplicate.
- reader 2: instruction: Same point as art3-1-001; near-duplicate.

## art3-1-014 · C1 · text · zz-blind-c1-art-names-1.csv:15

Task: Correct the sentence: Smiths have invited us to their wedding anniversary.
Key: {"kind": "text", "accepted": [["The Smiths have invited us to their wedding anniversary."]]}
- reader 1: another correct answer, not accepted: ["The Smiths've invited us to their wedding anniversary. (unusual)"]
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance.
- reader 1: sense: 'invited us to their wedding anniversary' is slightly odd; 'anniversary party' more natural.
- reader 2: another correct answer, not accepted: ["The Smiths've invited us to their wedding anniversary. (rare contraction)"]
- reader 2: level: Could a B1 learner solve it? Yes: 'the + family name plural' is B1.
- reader 2: sense: 'invited us to their wedding anniversary' is slightly odd; 'anniversary party' is more natural.

## art3-1-015 · C1 · text · zz-blind-c1-art-names-1.csv:16

Task: Correct the sentence: There's the Ms Clark at reception who says she has an appointment.
Key: {"kind": "text", "accepted": [["There's a Ms Clark at reception who says she has an appointment.", "There is a Ms Clark at reception who says she has an appointment."]]}
- reader 1: another correct answer, not accepted: ["There's a Ms. Clark at reception who says she has an appointment. (US)"]
- reader 2: another correct answer, not accepted: ["There's a Ms. Clark at reception who says she has an appointment. (AmE full stop)", "There's Ms Clark at reception who says she has an appointment. (grammatical if she is known, less natural with 'who says she has an appointment')"]

## art3-1-016 · C1 · gap · zz-blind-c1-art-names-1.csv:17

Task: She used to be ___ nurse, and now she's ___ GP in a small town.
word_cards: the | a | an
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 1: a wrong option that fits: 'the GP' possible if she is the only GP in the town (less natural with 'in a small town').
- reader 1: instruction: No instruction text.
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance. Articles with jobs is A2.
- reader 2: instruction: 'an' card is a non-option for both gaps (nurse, GP both consonant sounds).
- reader 2: level: Not C1: a + job twice is A2/B1.
- reader 2: sense: 'now she's the GP in a small town' (the only GP there) is possible, less natural.

## art3-1-017 · C1 · gap · zz-blind-c1-art-names-1.csv:18

Task: So ___ man walks into a bar and orders a glass of milk.
word_cards: this | that | the
Key: {"kind": "gap", "accepted": [["this"]]}
- reader 1: instruction: No instruction text; 'this' and 'that' are not articles, fine as cards but topic label mismatch.
- reader 2: a wrong option that fits: 'that' marginally possible if a man already known to the listener ('So that man walks into a bar...'), but unnatural as a joke opening.
- reader 2: instruction: Topic is articles but the answer is a demonstrative; fine for nuance but note.

## art3-1-018 · C1 · gap · zz-blind-c1-art-names-1.csv:19

Task: We've got two Peter Clarks at work. I mean ___ Peter Clark in sales, not ___ one in IT.
word_cards: the | a | —
Key: {"kind": "gap", "accepted": [["the"], ["the"]]}
- reader 1: a wrong option that fits: '—': 'I mean Peter Clark in sales, not the one in IT' is natural colloquial office English (cf. 'John in accounts').
- reader 1: instruction: No instruction text.
- reader 2: sense: 'I mean Peter Clark in sales, not the one in IT' (no article) is common in speech; less natural than 'the' but not wrong.

## art3-1-019 · C1 · gap · zz-blind-c1-art-names-1.csv:20

Task: Her new film stars ___ legendary actor Michael Caine.
word_cards: the | a | an
Key: {"kind": "gap", "accepted": [["the"]]}
- reader 1: instruction: No instruction text.
- reader 2: instruction: Zero article ('stars legendary actor Michael Caine', journalistic) is also correct but no '—' card; fine. 'an' is a non-option.

## art3-1-020 · C1 · gap · zz-blind-c1-art-names-1.csv:21

Task: He's been given ___ role of ___ team leader.
word_cards: a | — | the
Key: {"kind": "gap", "accepted": [["the"], ["—"]]}
- reader 1: a wrong option that fits: 'the role of the team leader' is grammatical if one specific team is meant (less natural).
- reader 1: instruction: No instruction text.
- reader 2: sense: 'the role of a team leader' is grammatical (role typical of a team leader), less natural here; arguably a second answer.

## art3-1-021 · C1 · gap · zz-blind-c1-art-names-1.csv:22

Task: Is that ___ Rolex? It must have cost ___ fortune.
word_cards: an | — | a
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 1: instruction: No instruction text.
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance.
- reader 2: level: Not C1: a + brand noun and 'cost a fortune' are B1.
- reader 2: sense: 'an' only a sound-based distractor; '—' not believable for 'cost ___ fortune'.

## art3-1-022 · C1 · gap · zz-blind-c1-art-names-1.csv:23

Task: At 34, our CEO is ___ youngest in the industry, and she's ___ economist by training.
word_cards: an | a | the
Key: {"kind": "gap", "accepted": [["the"], ["an"]]}
- reader 1: instruction: No instruction text.
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance. Superlative 'the' and 'an economist' are B1.
- reader 2: level: Not C1: the + superlative and an + vowel sound are A2/B1.

## art3-1-023 · C1 · gap · zz-blind-c1-art-names-1.csv:24

Task: If you want to know about the old days, ask ___ Taylors. They've lived on this street for forty years.
word_cards: a | — | the
Key: {"kind": "gap", "accepted": [["the"]]}
- reader 1: instruction: No instruction text.
- reader 1: level: A B1 learner can solve it: articles with jobs/basic indefinite use is A2-B1, no C1 nuance.
- reader 2: level: Not C1: 'the Taylors' (family) is B1; 'a' and '—' are easy to rule out.

## art3-1-025 · C1 · order · zz-blind-c1-art-names-1.csv:26

Task: Put the words in order.
word_cards: appointed | been | the | she | has | head | department | of
Key: {"kind": "order", "sentence": "she has been appointed head of the department", "also": []}
- reader 1: another correct answer, not accepted: ['she has been appointed the head of department (less natural)', 'has she been appointed head of the department (question; no punctuation card rules it out)']
- reader 2: another correct answer, not accepted: ['she has been appointed the head of department (less natural)', 'has she been appointed head of the department (question)']

## art3-1-027 · C1 · match · zz-blind-c1-art-names-1.csv:28

Task: Match each sentence with its meaning.
left: There's a Mr Brown at the door. | The Browns are at the door. | Is that the Mr Brown, the famous chef?
right: the whole family | someone I don't know | the well-known one
Key: {"kind": "match", "pairs": [["There's a Mr Brown at the door.", "someone I don't know"], ["The Browns are at the door.", "the whole family"], ["Is that the Mr Brown, the famous chef?", "the well-known one"]]}
- reader 1: sense: 'the whole family': 'The Browns' may be just a couple; 'the family / Mr and Mrs Brown' safer.
- reader 2: instruction: Gives away: 'the famous chef' in the sentence matches 'the well-known one'; plural 'Browns' matches 'whole family'; only copying needed.
- reader 2: level: Could a B1 learner solve it? Yes, by the giveaways.

