# Blind check th1216b: flags for the judge

13 tasks, 2 readers.

## th1216b-001 · A2.1 · order · there-too-1.csv:9

Task: Put the words in order.
word_cards: are | there | hotels | in | how | town | your | many
Key: {"kind": "order", "sentence": "how many hotels are there in your town", "also": ["how many hotels in your town are there"]}
- reader 2: sense: Second order is grammatical but less natural.

## th1216b-002 · A2.1 · order · there-too-1.csv:10

Task: Put the words in order.
word_cards: is | there | office | a | supermarket | to | next | my
Key: {"kind": "order", "sentence": "there is a supermarket next to my office", "also": ["next to my office there is a supermarket"]}
- reader 1: answer not accepted: is there a supermarket next to my office
- reader 2: answer not accepted: is there a supermarket next to my office
- reader 2: instruction: No capital letter or punctuation, so statement and question both fit; instruction does not say which.

## th1216b-004 · A2.1 · gap · there-too-1.csv:14

Task: How many students ___ ___ in your English class now?
word_cards: is | are | it | there
Key: {"kind": "gap", "accepted": [["are"], ["there"]]}
- reader 2: a wrong option that fits: 'is there' is heard in informal speech but wrong for plural students; 'it' cards are distractors only

## th1216b-005 · A2.2 · gap · there-too-1.csv:17

Task: When I arrived at the party, there ___ only three people in the room. (be)
Key: {"kind": "gap", "accepted": [["were"]]}
- reader 1: another correct answer, not accepted: [['was']]
- reader 1: instruction: 'was' is common informal spoken English (there was only three people); only 'were' is formal-correct. Decide whether to accept it.
- reader 2: another correct answer, not accepted: [['was']]
- reader 2: sense: 'there was only three people' is common informally; learner may type 'was'. (be) hint gives the verb away.

## th1216b-007 · B1.1 · text · there-too-1.csv:31

Task: Say it another way with *enough*: Lisa is too young to go to the concert alone.
Key: {"kind": "text", "accepted": [["Lisa isn't old enough to go to the concert alone.", "Lisa is not old enough to go to the concert alone."]]}
- reader 2: another correct answer, not accepted: ["Lisa isn't old enough to go to the concert on her own.", 'Lisa is not old enough to go to the concert on her own.', "Lisa isn't old enough to go to the concert by herself.", 'Lisa is not old enough to go to the concert by herself.']

## th1216b-008 · B1.1 · gap · there-too-1.csv:36

Task: There weren't ___ ___ for everyone, so some of us had to stand.
word_cards: too | very | chairs | enough
Key: {"kind": "gap", "accepted": [["enough"], ["chairs"]]}
- reader 1: instruction: Only two cards can make sense (chairs, enough), so it is solved by elimination; 'too' and 'very' are not believable errors.
- reader 1: level: Too easy for B1.1 (A2-type task).

## th1216b-009 · B1.1 · order · there-too-1.csv:38

Task: Put the words in order.
word_cards: the | say | too | to | at | she | anything | meeting | nervous | was
Key: {"kind": "order", "sentence": "she was too nervous to say anything at the meeting", "also": ["at the meeting she was too nervous to say anything", "she was too nervous at the meeting to say anything"]}
- reader 2: another correct answer, not accepted: ['was she too nervous to say anything at the meeting']
- reader 2: instruction: Statement or question both possible with lower-case cards and no punctuation.
- reader 2: sense: Last order is less natural.

## th1216b-010 · B1.1 · order · there-too-1.csv:39

Task: Put the words in order.
word_cards: flat | rent | for | expensive | is | too | us | to | this
Key: {"kind": "order", "sentence": "this flat is too expensive for us to rent", "also": ["this flat is too expensive to rent for us"]}
- reader 1: another correct answer, not accepted: ['this flat is too expensive to rent for us (less natural)']
- reader 2: another correct answer, not accepted: ['is this flat too expensive for us to rent']
- reader 2: instruction: Statement or question both possible; no punctuation given.
- reader 2: sense: Third is less natural.

## th1216b-011 · B1.1 · order · there-too-1.csv:40

Task: Put the words in order.
word_cards: to | country | vote | enough | you | in | old | your | are
Key: {"kind": "order", "sentence": "are you old enough to vote in your country", "also": ["in your country are you old enough to vote", "are you old enough in your country to vote", "you are old enough to vote in your country", "in your country you are old enough to vote", "you are old enough in your country to vote"]}
- reader 1: instruction: Cards have no capital or punctuation, so the question 'Are you old enough to vote in your country?' is also correct; instruction does not say statement.
- reader 2: instruction: Statement or question both possible; no punctuation given.

## th1216b-012 · B1.1 · text · there-too-1.csv:43

Task: Join the sentences with *too … to*: It was very windy. We couldn't play tennis.
Key: {"kind": "text", "accepted": [["It was too windy to play tennis.", "It was too windy for us to play tennis.", "It was too windy for me to play tennis."]]}
- reader 2: sense: Original sentence has 'We', so 'for us' version is equally correct.

