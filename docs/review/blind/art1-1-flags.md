# Blind check art1-1: flags for the judge

28 tasks, 2 readers.

## art1-1-001 · C1 · mcq · zz-blind-c1-art-one-1.csv:2

Task: Which sentence has a mistake?
options: It was an honest mistake, so don't worry. | He works for a European bank in Frankfurt. | I'll be back in half an hour. | She's got a place at an university in Leeds.
Key: {"kind": "mcq", "correct": "She's got a place at an university in Leeds.", "wrong": ["It was an honest mistake, so don't worry.", "He works for a European bank in Frankfurt.", "I'll be back in half an hour."]}
- reader 1: level: 'an university' is a standard A2/B1 a/an point; a B1 learner solves it.
- reader 2: level: 'an university' is the classic B1 a/an error; a B1 learner spots it at once. Not C1.

## art1-1-002 · C1 · mcq · zz-blind-c1-art-one-1.csv:3

Task: Which sentence has a mistake?
options: The museum is a short walk from the station. | Ben is old friend of mine from school. | Close one eye and look through the lens. | We get paid once a month.
Key: {"kind": "mcq", "correct": "Ben is old friend of mine from school.", "wrong": ["We get paid once a month.", "Close one eye and look through the lens.", "The museum is a short walk from the station."]}
- reader 1: level: Missing article before a singular noun is A2/B1; a B1 learner spots it at once.
- reader 2: level: Missing article before a singular countable noun is A2/B1; the only C1 element (of mine) is not tested.

## art1-1-003 · C1 · mcq · zz-blind-c1-art-one-1.csv:4

Task: Choose the correct option: Just ___ more email and I'm done for the day.
options: one | an | a
Key: {"kind": "mcq", "correct": "one", "wrong": ["a", "an"]}
- reader 1: level: 'one more' is B1; 'a more email' and 'an' are obviously impossible, so the task is easy at C1.
- reader 2: level: 'a more'/'an more' are impossible; 'one more' is A2/B1. Too easy for C1.
- reader 2: sense: Distractors 'an' and 'a' are not believable C1 mistakes (nobody writes 'a more email').

## art1-1-006 · C1 · mcq · zz-blind-c1-art-one-1.csv:7

Task: Which sentence has a mistake?
options: We need a used car, nothing fancy. | It was an honour to work with her. | An one-way ticket to Glasgow, please. | The doctor sent me for an X-ray.
Key: {"kind": "mcq", "correct": "An one-way ticket to Glasgow, please.", "wrong": ["It was an honour to work with her.", "The doctor sent me for an X-ray.", "We need a used car, nothing fancy."]}
- reader 1: level: B2 at most ('a one-way' is a known pronunciation point); 'an X-ray'/'an honour' are B1.

## art1-1-007 · C1 · mcq · zz-blind-c1-art-one-1.csv:8

Task: Choose the correct option: The flat costs 900 euros ___ month, bills included.
options: one | a | an
Key: {"kind": "mcq", "correct": "a", "wrong": ["one", "an"]}
- reader 1: level: '900 euros a month' (rate) is A2/B1; 'one' and 'an' are clearly wrong. Not C1.
- reader 2: level: '900 euros a month' is B1 rate usage; 'one month'/'an month' are easy to reject. Not C1.
- reader 2: sense: 'an month' is not a believable mistake.

## art1-1-008 · C1 · mcq · zz-blind-c1-art-one-1.csv:9

Task: Which sentence has a mistake?
options: That's a useful tip, thanks. | One day I'd like to sail around the world. | The bus to the airport takes a half of an hour. | She calls her mother three times a week.
Key: {"kind": "mcq", "correct": "The bus to the airport takes a half of an hour.", "wrong": ["One day I'd like to sail around the world.", "She calls her mother three times a week.", "That's a useful tip, thanks."]}
- reader 1: level: 'half an hour' is A2/B1; the other three sentences are elementary. Could be solved by a B1 learner.
- reader 1: sense: 'a half of an hour' is a rather unlikely, double-error form; 'a half an hour' or 'half of an hour' would be more believable learner mistakes.
- reader 2: sense: Note: 'a half hour' is correct American English, so a learner who knows AmE might hesitate, but 'a half of an hour' is wrong in both varieties.

## art1-1-011 · C1 · gap · zz-blind-c1-art-one-1.csv:12

Task: Complete with one word: I've got two brothers. One is a pilot and ___ other is a nurse.
Key: {"kind": "gap", "accepted": [["the"]]}
- reader 1: level: 'one ... the other' is B1; a B1 learner solves it.
- reader 2: level: 'One ... the other' with two items is B1. Not C1.

## art1-1-012 · C1 · gap · zz-blind-c1-art-one-1.csv:13

Task: Complete with one word: Our cat wanders from one neighbour's garden to ___ all day.
Key: {"kind": "gap", "accepted": [["another"]]}
- reader 1: level: B1/B2 rather than C1 ('from one ... to another' is a fixed pattern).
- reader 2: another correct answer, not accepted: [["another's"]]
- reader 2: instruction: 'another's' (= another neighbour's garden) is one word and fully correct, arguably more precise; must be accepted.

## art1-1-013 · C1 · gap · zz-blind-c1-art-one-1.csv:14

Task: Complete with one word: The museum tickets cost 15 euros ___ person.
Key: {"kind": "gap", "accepted": [["a", "per"]]}
- reader 1: level: Rate expression 'per person / a person' is B1.
- reader 2: instruction: Both 'per' and 'a' are correct one-word answers; the key must accept both ('each' after the noun would be fine but not here).

## art1-1-014 · C1 · text · zz-blind-c1-art-one-1.csv:15

Task: Rewrite with *of mine*: Sam is one of my old friends.
Key: {"kind": "text", "accepted": [["Sam is an old friend of mine.", "Sam's an old friend of mine."]]}
- reader 1: level: 'an old friend of mine' is B1.
- reader 1: sense: 'one of my old friends' and 'an old friend of mine' are not quite the same (old friend = long-standing friend vs one of several); acceptable but note.
- reader 2: level: Close to B1: 'one of my friends' -> 'a friend of mine' is taught at B1.

## art1-1-015 · C1 · text · zz-blind-c1-art-one-1.csv:16

Task: Say it another way with *half*: The flight takes thirty minutes.
Key: {"kind": "text", "accepted": [["The flight takes half an hour.", "The flight takes only half an hour.", "The flight only takes half an hour."]]}
- reader 1: another correct answer, not accepted: ['The flight takes a half hour. (AmE)', 'The flight takes a half-hour. (AmE)', "The flight's half an hour.", 'The flight is half an hour.', 'It takes half an hour.']
- reader 1: level: 'half an hour' is A2/B1; trivial at C1.
- reader 2: another correct answer, not accepted: ["The flight's half an hour.", 'The flight takes a half hour. (American English)', "It's a half-hour flight.", 'The flight is half an hour long.', 'The flight lasts half an hour.']
- reader 2: instruction: Instruction does not say to keep 'takes'; 'It's a half-hour flight' and AmE 'a half hour' are correct and must be accepted.
- reader 2: level: 'half an hour' is A2/B1.

## art1-1-016 · C1 · text · zz-blind-c1-art-one-1.csv:17

Task: Say it another way. Start with *I go swimming*: I go swimming on Tuesdays, Thursdays and Saturdays.
Key: {"kind": "text", "accepted": [["I go swimming three times a week.", "I go swimming on three days a week.", "I go swimming three days a week."]]}
- reader 1: another correct answer, not accepted: ['I go swimming three times weekly.', 'I go swimming every Tuesday, Thursday and Saturday.', 'I go swimming three times every week.']
- reader 1: instruction: Instruction 'Say it another way' does not say what to express (frequency with 'a week'); many rewrites are correct, e.g. 'every Tuesday, Thursday and Saturday', 'three days a week'. Specify the target (e.g. use *times* and *week*).
- reader 1: level: 'three times a week' is A2.
- reader 2: another correct answer, not accepted: ['I go swimming three times per week.', 'I go swimming three times every week. (less natural)', 'I go swimming three times a week, on Tuesdays, Thursdays and Saturdays.']
- reader 2: instruction: 'three days a week' is equally correct and natural; must be accepted.
- reader 2: level: 'three times a week' is B1.

## art1-1-017 · C1 · gap · zz-blind-c1-art-one-1.csv:18

Task: I've got two job offers. ___ is in Berlin and ___ ___ is in Vienna.
word_cards: A | another | the | One | other
Key: {"kind": "gap", "accepted": [["One"], ["the"], ["other"]]}
- reader 1: level: 'One ... the other' is B1; distractors 'A'/'another' are easy to reject.
- reader 2: level: 'One ... the other' is B1; distractors 'A' and 'another' are easy to reject.

## art1-1-018 · C1 · gap · zz-blind-c1-art-one-1.csv:19

Task: ___ evening last week, while I was cooking, the lights went out for about half ___ hour.
word_cards: One | an | a | A
Key: {"kind": "gap", "accepted": [["One"], ["an"]]}
- reader 1: a wrong option that fits: 'An evening last week' is marginally possible but unnatural; probably fine.
- reader 1: level: 'One evening' and 'half an hour' are B1; a B1 learner solves it.

## art1-1-021 · C1 · gap · zz-blind-c1-art-one-1.csv:22

Task: Clara? Yes, she's ___ colleague ___ mine from my first job.
word_cards: the | an | a | of
Key: {"kind": "gap", "accepted": [["a"], ["of"]]}
- reader 1: a wrong option that fits: 'the' in gap 1: 'she's the colleague of mine from my first job' is grammatical (definite, identifying which colleague, e.g. answering 'Clara?') though less natural than 'a'.
- reader 1: level: 'a colleague of mine' is B1.
- reader 2: instruction: Only one card ('of') can go in the second gap and 'mine' makes it obvious: half the task is given away.
- reader 2: level: 'a colleague of mine' is B1.

## art1-1-023 · C1 · gap · zz-blind-c1-art-one-1.csv:24

Task: The sales team keeps moving from ___ office to ___ .
word_cards: an | another | the | one | other
Key: {"kind": "gap", "accepted": [["one"], ["another"]]}
- reader 1: level: 'from one ... to another' is B1/B2, same point as 012.

## art1-1-024 · C1 · order · zz-blind-c1-art-one-1.csv:25

Task: Put the words in order.
word_cards: an | he's | friend | of | old | mine | from | university
Key: {"kind": "order", "sentence": "he's an old friend of mine from university", "also": []}
- reader 1: another correct answer, not accepted: ["from university, he's an old friend of mine (less natural)"]
- reader 1: level: B1 sentence; 'an old friend of mine' is B1.

## art1-1-025 · C1 · order · zz-blind-c1-art-one-1.csv:26

Task: Put the words in order.
word_cards: to | sea | live | like | day | by | i'd | the | one
Key: {"kind": "order", "sentence": "one day i'd like to live by the sea", "also": ["i'd like to live by the sea one day"]}
- reader 1: level: B1 sentence and vocabulary.
- reader 2: instruction: Both orders are natural; end position of 'one day' must be accepted.

## art1-1-026 · C1 · order · zz-blind-c1-art-one-1.csv:27

Task: Put the words in order.
word_cards: in | hour | with | of | an | quarter | a | be | you | i'll
Key: {"kind": "order", "sentence": "i'll be with you in a quarter of an hour", "also": ["in a quarter of an hour i'll be with you"]}
- reader 1: another correct answer, not accepted: ["in a quarter of an hour i'll be with you (less natural)"]
- reader 1: level: 'a quarter of an hour' is B1.
- reader 2: another correct answer, not accepted: ["in a quarter of an hour i'll be with you (less natural but correct)"]

## art1-1-027 · C1 · match · zz-blind-c1-art-one-1.csv:28

Task: Match each beginning with its ending.
left: She was elected an | He teaches at a | We waited an | Our hotel was on a
right: MP for Bristol. | one-way street. | university in Leeds. | hour for the bus.
Key: {"kind": "match", "pairs": [["She was elected an", "MP for Bristol."], ["He teaches at a", "university in Leeds."], ["We waited an", "hour for the bus."], ["Our hotel was on a", "one-way street."]]}
- reader 1: level: The a/an cue makes it easy: 'an' pairs with MP/hour by sound; then meaning decides. B2 rather than C1.
- reader 2: level: The article on the left halves the choices; pairing is easy for B1.

## art1-1-028 · C1 · match · zz-blind-c1-art-one-1.csv:29

Task: Match each phrase with its meaning.
left: twice a week | a week or two | a day or so | a quarter of an hour
right: fifteen minutes | about one day | between one and two weeks | two times every week
Key: {"kind": "match", "pairs": [["twice a week", "two times every week"], ["a week or two", "between one and two weeks"], ["a day or so", "about one day"], ["a quarter of an hour", "fifteen minutes"]]}
- reader 1: level: All four phrases are B1; the meanings are near-transparent (twice/two times, quarter/fifteen). Not C1.
- reader 2: level: All four are transparent B1 phrases; 'twice'/'two times' and 'quarter'/'fifteen' match by word alone. Not C1.

