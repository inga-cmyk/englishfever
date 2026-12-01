# Blind check art23-3: flags for the judge

54 tasks, 2 readers.

## art23-3-001 · C1 · mcq · zz-blind-c1-art-gen-1.csv:2

Task: Which sentence has a mistake?
options: The internet has made remote work possible for millions. | Fear of failure stops many people from trying. | We spent the whole afternoon at the beach. | A smartphone has completely changed the way we travel.
Key: {"kind": "mcq", "correct": "A smartphone has completely changed the way we travel.", "wrong": ["The internet has made remote work possible for millions.", "Fear of failure stops many people from trying.", "We spent the whole afternoon at the beach."]}
- reader 1: sense: Mild: 'A smartphone has changed the way we travel' is not impossible to some ears (non-generic reading, e.g. one's own phone); the wrong sentence is clearer with a historical-invention frame.

## art23-3-005 · C1 · mcq · zz-blind-c1-art-gen-1.csv:6

Task: Choose the correct option: Spinach is said to be full of ___ iron.
options: an | — | the
Key: {"kind": "mcq", "correct": "—", "wrong": ["an", "the"]}
- reader 2: level: Zero article with a mass noun (full of iron) is B1/B2; little C1 nuance.

## art23-3-008 · C1 · gap · zz-blind-c1-art-gen-1.csv:9

Task: Write *a*, *an* or *the*: Rents are rising all over ___ country, not only in the capital.
Key: {"kind": "gap", "accepted": [["the"]]}
- reader 2: level: 'all over the country' is a fixed phrase, B1-level; not really C1.

## art23-3-011 · C1 · gap · zz-blind-c1-art-gen-1.csv:12

Task: Use the word in brackets: Can we have two ___ and a slice of cake, please? (coffee)
Key: {"kind": "gap", "accepted": [["coffees", "cups of coffee"]]}
- reader 1: level: Too easy for C1: 'two coffees' (countable drink order) is A2/B1; a B1 learner solves it.
- reader 2: level: Countable 'two coffees' is B1; 'two' gives it away, so not C1.

## art23-3-012 · C1 · gap · zz-blind-c1-art-gen-1.csv:13

Task: Write *a*, *an* or *the*: She's got ___ excellent knowledge of local history.
Key: {"kind": "gap", "accepted": [["an"]]}
- reader 2: instruction: Zero article ('She's got excellent knowledge of local history') is also correct English, but the instruction excludes it; a learner may be confused.

## art23-3-015 · C1 · text · zz-blind-c1-art-gen-1.csv:16

Task: Correct the sentence: Experience I had in Japan changed my life.
Key: {"kind": "text", "accepted": [["The experience I had in Japan changed my life.", "An experience I had in Japan changed my life.", "The experience that I had in Japan changed my life.", "An experience that I had in Japan changed my life."]]}
- reader 2: sense: 'An experience I had in Japan...' is also correct (one of several experiences); the sentence does not force 'the'.

## art23-3-024 · C1 · order · zz-blind-c1-art-gen-1.csv:25

Task: Put the words in order.
word_cards: plans | what | your | future | the | for | are
Key: {"kind": "order", "sentence": "what are your plans for the future", "also": ["what are the plans for your future"]}
- reader 1: another correct answer, not accepted: ['what are the plans for your future (less natural, but correct)']
- reader 1: level: Fairly easy for C1: fixed phrase 'plans for the future'; B1 learner could solve.
- reader 2: level: Short question, B1 word order; the article point is minimal for C1.

## art23-3-025 · C1 · order · zz-blind-c1-art-gen-1.csv:26

Task: Put the words in order.
word_cards: start | you | like | coffee | a | before | we | would
Key: {"kind": "order", "sentence": "would you like a coffee before we start", "also": ["before we start would you like a coffee", "you would like a coffee before we start", "before we start you would like a coffee"]}
- reader 1: level: Easy for C1: 'Would you like a coffee' is A2/B1.
- reader 2: another correct answer, not accepted: ['before we start would you like a coffee (less natural, needs a comma)']
- reader 2: level: B1 sentence; little C1 article nuance.

## art23-3-026 · C1 · order · zz-blind-c1-art-gen-1.csv:27

Task: Put the words in order.
word_cards: the | our | car | changed | the | cities | of | has | shape
Key: {"kind": "order", "sentence": "the car has changed the shape of our cities", "also": []}
- reader 2: another correct answer, not accepted: ['our car has changed the shape of the cities (grammatical but odd sense)']

## art23-3-027 · C1 · match · zz-blind-c1-art-gen-1.csv:28

Task: Match each sentence with its meaning.
left: I don't drink coffee. | Would you like a coffee? | The coffee was cold.
right: one cup of it | coffee in general | the coffee we were served
Key: {"kind": "match", "pairs": [["I don't drink coffee.", "coffee in general"], ["Would you like a coffee?", "one cup of it"], ["The coffee was cold.", "the coffee we were served"]]}
- reader 1: level: Easy for C1; B1 learner can match these.
- reader 2: level: B1-level contrast; easy for C1.

## art23-3-029 · C1 · mcq · zz-blind-c1-art-names-1.csv:3

Task: Choose the correct option: She's ___ project manager at a big IT firm that has about twenty of them.
options: the | — | a
Key: {"kind": "mcq", "correct": "a", "wrong": ["the", "—"]}
- reader 1: sense: 'a big IT firm that has about twenty of them' is clumsy (them = project managers, awkward reference); it also spells out the reason for the answer.
- reader 2: instruction: 'that has about twenty of them' all but gives the answer away.

## art23-3-032 · C1 · mcq · zz-blind-c1-art-names-1.csv:6

Task: Choose the correct option: We've bought ___ second-hand Volvo, and it runs perfectly.
options: a | the | —
Key: {"kind": "mcq", "correct": "a", "wrong": ["the", "—"]}
- reader 2: level: Brand name as countable product with 'a' after an adjective is B1/B2; easy for C1.

## art23-3-042 · C1 · text · zz-blind-c1-art-names-1.csv:16

Task: Correct the sentence: There's the Ms Clark at reception who says she has an appointment.
Key: {"kind": "text", "accepted": [["There's a Ms Clark at reception who says she has an appointment.", "There is a Ms Clark at reception who says she has an appointment."]]}
- reader 1: another correct answer, not accepted: ["There's Ms Clark at reception who says she has an appointment. (correct English, only removing 'the'; less natural if she is unknown)"]
- reader 2: another correct answer, not accepted: ["There's Ms Clark at reception, who says she has an appointment. (less natural; loses the 'someone I don't know' sense)"]

## art23-3-043 · C1 · gap · zz-blind-c1-art-names-1.csv:17

Task: She used to be ___ nurse, and now she's ___ GP with her own practice.
word_cards: the | a | an
Key: {"kind": "gap", "accepted": [["a"], ["a"]]}
- reader 2: level: Jobs with a/an is A2/B1; not C1.

## art23-3-044 · C1 · gap · zz-blind-c1-art-names-1.csv:18

Task: So ___ man walks into a bar and orders a glass of milk.
word_cards: the | this
Key: {"kind": "gap", "accepted": [["this"]]}
- reader 1: instruction: Only two cards and 'this' is not an article; with 'the' clearly impossible without prior mention, it is a two-way choice that is easy to guess.
- reader 2: instruction: Only two cards, one gap: a 50/50 guess.

## art23-3-047 · C1 · gap · zz-blind-c1-art-names-1.csv:21

Task: He's been given ___ role of ___ team leader.
word_cards: — | the | a
Key: {"kind": "gap", "accepted": [["the"], ["—"]]}
- reader 1: a wrong option that fits: 'the' in the second gap: 'the role of the team leader' is grammatical (less natural; slightly different meaning).

## art23-3-052 · C1 · order · zz-blind-c1-art-names-1.csv:26

Task: Put the words in order.
word_cards: head | appointed | has | she | of | the | been | department
Key: {"kind": "order", "sentence": "she has been appointed head of the department", "also": ["she has been appointed the head of department"]}
- reader 1: another correct answer, not accepted: ["she has been appointed the head of department (BrE 'head of department', also correct)", 'has she been appointed head of the department (question, if punctuation not fixed)']
- reader 2: another correct answer, not accepted: ['has she been appointed head of the department (question)']

## art23-3-053 · C1 · order · zz-blind-c1-art-names-1.csv:27

Task: Put the words in order.
word_cards: with | into | so | guy | walks | this | parrot | café | a | a
Key: {"kind": "order", "sentence": "so this guy walks into a café with a parrot", "also": ["so this guy with a parrot walks into a café"]}
- reader 2: another correct answer, not accepted: ['so a guy walks into a café with this parrot (less natural)']

## art23-3-054 · C1 · match · zz-blind-c1-art-names-1.csv:28

Task: Match each sentence with its meaning.
left: There's a Mr Brown at the door. | The Browns are here. | Is that the Mr Brown?
right: Mr and Mrs Brown | the famous one | someone I don't know
Key: {"kind": "match", "pairs": [["There's a Mr Brown at the door.", "someone I don't know"], ["The Browns are here.", "Mr and Mrs Brown"], ["Is that the Mr Brown?", "the famous one"]]}
- reader 1: sense: Minor: 'The Browns' = the Brown family/couple; 'Mr and Mrs Brown' is narrower, but matching is unambiguous.

