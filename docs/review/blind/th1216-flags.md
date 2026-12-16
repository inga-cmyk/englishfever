# Blind check th1216: flags for the judge

51 tasks, 2 readers.

## th1216-001 · B1.1 · mcq · built-in

Task: Your home is in Liepāja, but this month you have a short job in Riga. Which sentence fits?
options: I live in Riga. | I lived in Riga. | I've lived in Riga for years. | I'm living in Riga this month.
Key: {"kind": "mcq", "correct": "I'm living in Riga this month.", "wrong": ["I live in Riga.", "I lived in Riga.", "I've lived in Riga for years."]}
- reader 1: instruction: The correct option repeats 'this month' from the task, so only copying is needed.

## th1216-002 · A2.2 · mcq · built-in

Task: Look at those dark clouds! Which sentence fits?
options: It will rain next May. | It's going to rain. | It rained last night. | It rains a lot here.
Key: {"kind": "mcq", "correct": "It's going to rain.", "wrong": ["It rains a lot here.", "It rained last night.", "It will rain next May."]}
- reader 2: sense: 'It will rain next May' and 'It rains a lot here' are correct English, only the context excludes them; 'It will rain' is a weak distractor (next May is silly).

## th1216-004 · B1.1 · gap · b1-tenses-1.csv:24

Task: I need a train ticket to Riga. How much ___ it ___? (cost)
Key: {"kind": "gap", "accepted": [["does", "will", "would"], ["cost"]]}
- reader 1: instruction: Nothing in the task fixes the tense: 'will it cost' and 'would it cost' are also correct.
- reader 2: instruction: Unclear which gaps the '(cost)' hint covers; it gives away the verb. Does/cost are not clearly the only fit: 'will it cost' is equally correct.
- reader 2: level: 'How much does it cost' is A1, too easy for B1.1.

## th1216-005 · A2.2 · text · correct-mistake-1.csv:7

Task: Correct the mistake: Sorry, I am not understanding the question.
Key: {"kind": "text", "accepted": [["Sorry, I don't understand the question.", "Sorry, I do not understand the question.", "Sorry, I can't understand the question.", "Sorry, I didn't understand the question."]]}
- reader 1: instruction: 'Correct the mistake' does not fix the tense; 'didn't understand' is also correct.
- reader 2: another correct answer, not accepted: [["I'm sorry, I don't understand the question."]]

## th1216-006 · A2.2 · mcq · gap-points-a2-1.csv:77

Task: Which sentence is correct?
options: I don't eat meat no more. | I no longer eat meat. | I don't any more eat meat. | I no more eat meat.
Key: {"kind": "mcq", "correct": "I no longer eat meat.", "wrong": ["I don't eat meat no more.", "I no more eat meat.", "I don't any more eat meat."]}
- reader 1: level: 'no longer' is B1 rather than A2.2.
- reader 1: sense: 'I don't any more eat meat' is a form nobody writes; 'I no more eat meat' is archaic/literary, not a believable learner error.
- reader 2: a wrong option that fits: 'I no more eat meat' is archaic but arguably correct English; 'I don't any more eat meat' is odd but not impossible.
- reader 2: level: 'no longer' is closer to B1.

## th1216-010 · A2.1 · gap · there-too-1.csv:4

Task: In my street ___ ___ a good Italian restaurant.
word_cards: have | is | there | are
Key: {"kind": "gap", "accepted": [["there"], ["is"]]}
- reader 2: instruction: No question mark or full stop shown; 'is there' could be read as a question inversion after 'In my street'.

## th1216-012 · A2.1 · gap · there-too-1.csv:6

Task: Sorry, there ___ any free tables right now. (not / be)
Key: {"kind": "gap", "accepted": [["aren't", "are not"]]}
- reader 1: sense: 'there isn't any free tables' is colloquial/non-standard, not accepted as correct.
- reader 2: instruction: Gap is one word but the hint '(not / be)' hides the contraction/full-form issue; both must be accepted.

## th1216-013 · A2.1 · text · there-too-1.csv:7

Task: Make a yes/no question: There is a gym in your hotel.
Key: {"kind": "text", "accepted": [["Is there a gym in your hotel?"]]}
- reader 1: instruction: 'yes/no question' is a grammar-type term A2.1 learners may not know; the task only swaps two words (too easy); 'There is a gym in your hotel' is an odd statement to give a learner.
- reader 2: another correct answer, not accepted: [['Is there a gym in the hotel?']]

## th1216-014 · A2.1 · text · there-too-1.csv:8

Task: Make it negative: There are many shops in my village.
Key: {"kind": "text", "accepted": [["There aren't many shops in my village.", "There are not many shops in my village."]]}
- reader 2: another correct answer, not accepted: [["There aren't any shops in my village."], ['There are no shops in my village.']]

## th1216-015 · A2.1 · order · there-too-1.csv:9

Task: Put the words in order.
word_cards: there | in | are | your | many | hotels | how | town
Key: {"kind": "order", "sentence": "how many hotels are there in your town", "also": []}
- reader 2: another correct answer, not accepted: [['how many hotels in your town are there']]

## th1216-016 · A2.1 · order · there-too-1.csv:10

Task: Put the words in order.
word_cards: my | next | big | there | office | to | supermarket | a | is
Key: {"kind": "order", "sentence": "there is a big supermarket next to my office", "also": ["next to my office there is a big supermarket"]}
- reader 1: another correct answer, not accepted: ['there is a big office next to my supermarket', 'next to my supermarket there is a big office']
- reader 1: sense: Swapping 'office' and 'supermarket' gives a correct sentence with a different meaning; nothing in the task fixes the meaning.

## th1216-018 · A2.1 · mcq · there-too-1.csv:12

Task: Which sentence has a mistake?
options: There is a nice beach near our hotel. | In my town are many old churches. | Our village has a small cinema. | There are two bakeries in my street.
Key: {"kind": "mcq", "correct": "In my town are many old churches.", "wrong": ["There is a nice beach near our hotel.", "There are two bakeries in my street.", "Our village has a small cinema."]}
- reader 2: a wrong option that fits: 'In my town are many old churches' is correct literary English (locative inversion); the other three are right, so the answer is arguable.
- reader 2: sense: Learners do not really write this; it is not a plain mistake but a stylistic inversion, so the 'mistake' is debatable.

## th1216-020 · A2.1 · gap · there-too-1.csv:14

Task: How many students ___ ___ in your English class now?
Key: {"kind": "gap", "accepted": [["are"], ["there"]]}
- reader 1: another correct answer, not accepted: [['are', 'studying'], ['are', 'learning'], ['are', 'sitting'], ['are', 'working']]
- reader 1: instruction: Nothing says the answer is 'there'; 'now' invites 'are studying/learning' etc., which are correct. Two-word gap with no hint.
- reader 2: another correct answer, not accepted: [['are', 'studying'], ['are', 'learning'], ['are', 'sitting'], ['are', 'taking'], ['are', 'present'], ['are', 'enrolled']]
- reader 2: instruction: Open gap with no cue: many verbs fit after 'are' (studying, learning, sitting...). Needs a hint or different frame.

## th1216-022 · A2.2 · mcq · there-too-1.csv:16

Task: Choose the correct option: There ___ some great bands at the festival last summer.
options: was | were | are | had
Key: {"kind": "mcq", "correct": "were", "wrong": ["was", "had", "are"]}
- reader 2: a wrong option that fits: 'was' is common in informal speech but non-standard.

## th1216-023 · A2.2 · gap · there-too-1.csv:17

Task: When I arrived at the party, there ___ only three people there. (be)
Key: {"kind": "gap", "accepted": [["were"]]}
- reader 1: sense: 'there ... there' in one sentence is awkward; 'there was only three people' is colloquial but not standard.
- reader 2: another correct answer, not accepted: [['was'], ['had been']]
- reader 2: instruction: 'there ... there' repeated is clumsy; 'was' (informal) and 'had been' also possible.

## th1216-025 · A2.2 · text · there-too-1.csv:19

Task: Make it negative: There was a lot of traffic this morning.
Key: {"kind": "text", "accepted": [["There wasn't a lot of traffic this morning.", "There was not a lot of traffic this morning.", "There wasn't much traffic this morning.", "There was not much traffic this morning.", "This morning there wasn't a lot of traffic.", "This morning there was not a lot of traffic.", "This morning there wasn't much traffic.", "This morning there was not much traffic."]]}
- reader 1: another correct answer, not accepted: [["There wasn't any traffic this morning."]]

## th1216-026 · A2.2 · mcq · there-too-1.csv:20

Task: Which sentence is correct?
options: There are a lot of noise in the street. | There have a lot of noise in the street. | Is a lot of noise in the street. | There is a lot of noise in the street.
Key: {"kind": "mcq", "correct": "There is a lot of noise in the street.", "wrong": ["There are a lot of noise in the street.", "Is a lot of noise in the street.", "There have a lot of noise in the street."]}
- reader 2: sense: Option 'Is a lot of noise in the street.' is a random non-sentence.

## th1216-027 · A2.2 · gap · there-too-1.csv:21

Task: Complete with *there* or *it*: There's a new café on my street. ___ is open until midnight.
Key: {"kind": "gap", "accepted": [["It"]]}
- reader 2: instruction: Choice 'there or it' narrows the task; 'This'/'That' would also fit if not restricted.

## th1216-028 · A2.2 · order · there-too-1.csv:22

Task: Put the words in order.
word_cards: there | lot | tourists | a | in | of | town | the | were | old
Key: {"kind": "order", "sentence": "there were a lot of tourists in the old town", "also": ["in the old town there were a lot of tourists"]}
- reader 1: another correct answer, not accepted: ['there were a lot of old tourists in the town', 'in the town there were a lot of old tourists']
- reader 1: sense: 'old tourists in the town' is correct English with a different meaning; nothing fixes which.
- reader 2: another correct answer, not accepted: [['there were a lot of old tourists in the town'], ['in the town there were a lot of old tourists']]

## th1216-031 · B1.1 · mcq · there-too-1.csv:25

Task: Which sentence is correct?
options: This suitcase is too heavy for me lift. | This suitcase is too much heavy for me to lift. | This suitcase is too heavy for me to lift. | This suitcase is too heavy that I can lift it.
Key: {"kind": "mcq", "correct": "This suitcase is too heavy for me to lift.", "wrong": ["This suitcase is too heavy for me lift.", "This suitcase is too heavy that I can lift it.", "This suitcase is too much heavy for me to lift."]}
- reader 1: sense: Option 1 is a near-copy of the right sentence (only 'to' missing).

## th1216-037 · B1.1 · gap · there-too-1.csv:31

Task: Lisa is only twelve. She's ___ to go to the concert alone. (not / old / enough)
Key: {"kind": "gap", "accepted": [["not old enough"]]}
- reader 1: another correct answer, not accepted: [['too young']]
- reader 1: instruction: All three words are given in brackets in the right order: only copying; too easy. Unclear whether it is one gap or three. A learner ignoring the hint may write 'too young' (correct).
- reader 2: instruction: All three words given: only reordering needed, very easy. 'She's not old enough' only.
- reader 2: level: Too easy for B1.1.

## th1216-040 · B1.1 · gap · there-too-1.csv:34

Task: She's eighty, but she isn't ___ ___ ___ learn new things.
word_cards: enough | old | to | too | for
Key: {"kind": "gap", "accepted": [["too"], ["old"], ["to"]]}
- reader 1: sense: 'isn't old enough to learn' is grammatical but illogical after 'but', so it is a fair wrong answer; negated 'too' is hard for B1.1.
- reader 2: a wrong option that fits: 'enough' + 'old' + 'to' ('isn't old enough to learn') is grammatical but illogical after 'She's eighty, but'.

## th1216-041 · B1.1 · gap · there-too-1.csv:35

Task: Are you ___ ___ ___ climb that mountain? It takes eight hours.
word_cards: for | enough | too | to | fit
Key: {"kind": "gap", "accepted": [["fit"], ["enough"], ["to"]]}
- reader 2: a wrong option that fits: 'too fit to climb' is grammatical but illogical; 'enough' also could precede 'fit' only wrongly.

## th1216-042 · B1.1 · gap · there-too-1.csv:36

Task: There wasn't ___ ___ for everyone in the car, so two of us took the bus.
word_cards: very | space | too | enough
Key: {"kind": "gap", "accepted": [["enough"], ["space"]]}
- reader 1: sense: 'space enough' is correct but old-fashioned/literary.
- reader 2: a wrong option that fits: 'space enough' is correct but old-fashioned.

## th1216-044 · B1.1 · order · there-too-1.csv:38

Task: Put the words in order.
word_cards: at | to | she | too | nervous | was | meeting | anything | the | say
Key: {"kind": "order", "sentence": "she was too nervous to say anything at the meeting", "also": ["at the meeting she was too nervous to say anything"]}
- reader 1: another correct answer, not accepted: ['she was too nervous at the meeting to say anything']
- reader 2: another correct answer, not accepted: [['she was too nervous at the meeting to say anything']]

## th1216-045 · B1.1 · order · there-too-1.csv:39

Task: Put the words in order.
word_cards: to | us | this | for | expensive | rent | is | flat | too
Key: {"kind": "order", "sentence": "this flat is too expensive for us to rent", "also": []}
- reader 1: another correct answer, not accepted: ['this flat is too expensive to rent for us']
- reader 1: sense: Second order is less natural but correct.
- reader 2: another correct answer, not accepted: [['to rent this flat is too expensive for us'], ['this flat is too expensive to rent for us']]
- reader 2: sense: 'rent' as noun/verb and 'flat' as noun make the order ambiguous; 'this flat rent' is also possible as a compound.

## th1216-046 · B1.1 · order · there-too-1.csv:40

Task: Put the words in order.
word_cards: enough | are | vote | country | you | in | to | your | old
Key: {"kind": "order", "sentence": "are you old enough to vote in your country", "also": ["in your country are you old enough to vote", "you are old enough to vote in your country", "in your country you are old enough to vote"]}
- reader 1: another correct answer, not accepted: ['are you old enough in your country to vote']
- reader 1: instruction: Cards have no capital or question mark and the task does not say 'question', so the statement is also possible.
- reader 2: another correct answer, not accepted: [['are you old enough in your country to vote']]

## th1216-049 · B1.1 · text · there-too-1.csv:43

Task: Join the sentences with *too … to*: It was very windy. We couldn't play tennis.
Key: {"kind": "text", "accepted": [["It was too windy to play tennis.", "It was too windy for us to play tennis."]]}
- reader 1: another correct answer, not accepted: ['It was too windy for me to play tennis.']
- reader 2: another correct answer, not accepted: [['It was too windy for tennis.']]

## th1216-050 · B1.1 · match · there-too-1.csv:44

Task: Match each sentence with what it means.
left: The bag is too heavy to carry. | The bag is light enough to carry. | The bag isn't big enough. | The bag is too big.
right: I need a smaller one. | I need a bigger one. | I can carry it. | I can't carry it.
Key: {"kind": "match", "pairs": [["The bag is too heavy to carry.", "I can't carry it."], ["The bag is light enough to carry.", "I can carry it."], ["The bag isn't big enough.", "I need a bigger one."], ["The bag is too big.", "I need a smaller one."]]}
- reader 1: instruction: Two pairings make sense; the task has more than one answer.
- reader 2: sense: Ambiguous pairing: too heavy / too big can each match 'I can't carry it' or 'I need a smaller one'.

## th1216-051 · B2.1 · mcq · typical-b2c1-1.csv:15

Task: Choose the correct option: I'll leave you my number in case you ___ any problems with the flat.
options: have | would have | had had | will have
Key: {"kind": "mcq", "correct": "have", "wrong": ["will have", "would have", "had had"]}
- reader 1: level: 'in case' + present simple is B1; the options are too easy for B2.1 and the task tests only the form.
- reader 1: sense: 'had had' is not a believable learner mistake here.
- reader 2: level: 'in case + present simple' is about B1, not B2.1.

