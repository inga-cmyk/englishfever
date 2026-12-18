# Blind check thinmore3: flags for the judge

64 tasks, 2 readers.

## thinmore3-001 · A2.1 · mcq · zz-blind-thin-more-3.csv:2

Task: Choose the correct option: We need ___ eggs for the cake.
options: a little | a few of | a few
Key: {"kind": "mcq", "correct": "a few", "wrong": ["a little", "a few of"]}
- reader 2: a wrong option that fits: a few of (wrong: needs 'the/my' after of)

## thinmore3-003 · A2.1 · gap · zz-blind-thin-more-3.csv:4

Task: Write *a few* or *a little*: I have ___ friends in Riga.
Key: {"kind": "gap", "accepted": [["a few"]]}
- reader 1: instruction: Gives both options in the instruction; choice is then easy (A2.1 ok).

## thinmore3-006 · A2.1 · gap · zz-blind-thin-more-3.csv:7

Task: Write *some* or *any*: We haven't got ___ coffee. Can you buy ___ ?
Key: {"kind": "gap", "accepted": [["any"], ["some", "any"]]}
- reader 1: another correct answer, not accepted: ["any / any; some / any (less natural, 'any' = any at all)"]
- reader 2: another correct answer, not accepted: ['any (for the second gap, less natural)']

## thinmore3-008 · A2.1 · text · zz-blind-thin-more-3.csv:9

Task: Make it negative: There are some apples in the bag.
Key: {"kind": "text", "accepted": [["There aren't any apples in the bag.", "There are not any apples in the bag.", "There are no apples in the bag."]]}
- reader 1: another correct answer, not accepted: ["There are no apples in the bag.; There aren't many apples in the bag. (changes meaning)"]

## thinmore3-012 · A2.1 · gap · zz-blind-thin-more-3.csv:13

Task: My son hates ___ (do) his homework.
Key: {"kind": "gap", "accepted": [["doing", "to do"]]}
- reader 2: instruction: Both doing and to do are correct after hate; answer list must accept both

## thinmore3-014 · A2.1 · text · zz-blind-thin-more-3.csv:15

Task: Correct the mistake: I want learning English.
Key: {"kind": "text", "accepted": [["I want to learn English."]]}
- reader 1: another correct answer, not accepted: ['I want to study English.; I want to speak English. (verb choice open)']
- reader 2: another correct answer, not accepted: ['I want to study English.; I want to learn English']

## thinmore3-016 · A2.1 · text · zz-blind-thin-more-3.csv:17

Task: Say it another way in one sentence with *enjoy*: Reading is my favourite free-time activity.
Key: {"kind": "text", "accepted": [["I enjoy reading.", "I really enjoy reading.", "I enjoy reading in my free time."]]}
- reader 1: another correct answer, not accepted: ['I enjoy reading.; Reading is something I enjoy in my free time.']
- reader 1: instruction: Instruction names 'enjoy'; fine but gives the verb.
- reader 2: another correct answer, not accepted: ['I enjoy reading.; Reading is what I enjoy in my free time.; I enjoy reading in my spare time.; I enjoy reading books in my free time.']
- reader 2: instruction: Very open task: many correct sentences; the key cannot list them all

## thinmore3-021 · B1.1 · gap · zz-blind-thin-more-3.csv:22

Task: I ___ (open) the door, ___ (turn) on the light and ___ (see) a big spider.
Key: {"kind": "gap", "accepted": [["opened"], ["turned"], ["saw"]]}
- reader 1: level: Simple past sequence is A2, easy for B1.1

## thinmore3-023 · B1.1 · text · zz-blind-thin-more-3.csv:24

Task: Join the sentences with *while*: Tom was cycling to work. He saw an accident.
Key: {"kind": "text", "accepted": [["Tom saw an accident while he was cycling to work.", "While Tom was cycling to work, he saw an accident.", "While he was cycling to work, Tom saw an accident.", "While Tom was cycling to work he saw an accident.", "Tom saw an accident while cycling to work.", "he saw an accident while Tom was cycling to work.", "While he was cycling to work, tom saw an accident.", "While cycling to work, tom saw an accident."]]}
- reader 1: another correct answer, not accepted: ['Tom saw an accident while he was cycling to work.; While cycling to work, Tom saw an accident.']

## thinmore3-025 · B1.1 · mcq · zz-blind-thin-more-3.csv:26

Task: Choose the correct option: I ___ coffee, but now I drink it every morning.
options: didn't used to like | wasn't use to like | didn't use to like
Key: {"kind": "mcq", "correct": "didn't use to like", "wrong": ["didn't used to like", "wasn't use to like"]}
- reader 2: a wrong option that fits: didn't used to like (common informal usage, many teachers accept it)

## thinmore3-027 · B1.1 · gap · zz-blind-thin-more-3.csv:28

Task: Complete with *used to* and the verb: When I was a child, I ___ (play) in the street every day.
Key: {"kind": "gap", "accepted": [["used to play"]]}
- reader 1: another correct answer, not accepted: ['would play (but task asks for used to)']

## thinmore3-029 · B1.1 · text · zz-blind-thin-more-3.csv:30

Task: Make a question with *What*: He used to do a lot of sport.
Key: {"kind": "text", "accepted": [["What did he use to do?", "What did he use to do a lot of?"]]}
- reader 1: another correct answer, not accepted: ['What did he used to do? (nonstandard)']
- reader 2: another correct answer, not accepted: ['What did he use to do a lot of?; What did he used to do?']

## thinmore3-030 · B1.1 · text · zz-blind-thin-more-3.csv:31

Task: Rewrite with *used to*: My grandfather was a fisherman, but he isn't now.
Key: {"kind": "text", "accepted": [["My grandfather used to be a fisherman.", "My grandfather used to be a fisherman, but he isn't now.", "My grandfather used to be a fisherman, but he isn't any more.", "My grandfather used to be a fisherman, but not now."]]}
- reader 2: another correct answer, not accepted: ['My grandfather used to work as a fisherman.']

## thinmore3-037 · B1.1 · gap · zz-blind-thin-more-3.csv:38

Task: Why ___ you ___ (wear) sunglasses? It's raining!
Key: {"kind": "gap", "accepted": [["are"], ["wearing"]]}
- reader 1: answer not accepted: are wearing
- reader 1: another correct answer, not accepted: ["'re wearing"]
- the readers disagree

## thinmore3-038 · B1.1 · text · zz-blind-thin-more-3.csv:39

Task: Make a question with *Who*: Lisa is talking to someone on the phone.
Key: {"kind": "text", "accepted": [["Who is Lisa talking to on the phone?", "Who is Lisa talking to?", "Who's Lisa talking to on the phone?", "Who's Lisa talking to?"]]}
- reader 1: another correct answer, not accepted: ["Who's Lisa talking to on the phone?; Who is Lisa talking to?; To whom is Lisa talking on the phone? (formal)"]
- reader 2: another correct answer, not accepted: ["Who is Lisa talking to?; Who's Lisa talking to?; Who is Lisa speaking to on the phone?"]

## thinmore3-040 · B1.1 · gap · zz-blind-thin-more-3.csv:41

Task: We ___ (leave) for the airport at five tomorrow morning, so we're going to bed early.
Key: {"kind": "gap", "accepted": [["are leaving", "'re leaving", "are going to leave", "'re going to leave"]]}
- reader 1: another correct answer, not accepted: ["'re leaving; leave; are going to leave"]
- reader 1: a wrong option that fits: 'leave' / 'are going to leave' fit too (timetable / plan)
- reader 2: another correct answer, not accepted: ["'re leaving; are going to leave; leave (timetable use)"]

## thinmore3-043 · A2.2 · gap · zz-blind-thin-more-3.csv:44

Task: Complete with one word: ___ I studied a lot, I didn't pass the test.
Key: {"kind": "gap", "accepted": [["Although", "Though", "While"]]}
- reader 1: another correct answer, not accepted: ['Though; Even though']
- reader 2: another correct answer, not accepted: ['Though; Even though']
- reader 2: instruction: Several words fit (Although / Though / Even though); instruction 'one word' excludes Even though only

## thinmore3-047 · A2.2 · text · zz-blind-thin-more-3.csv:48

Task: Correct the mistake: The train was late because of it was snowing.
Key: {"kind": "text", "accepted": [["The train was late because it was snowing.", "The train was late because of the snow.", "Because it was snowing, the train was late.", "Because of the snow, the train was late."]]}
- reader 2: another correct answer, not accepted: ['The train was late because of the snow.; The train was late because of snow.']
- reader 2: instruction: Two corrections possible (because of the snow / because it was snowing); instruction does not say which to keep

## thinmore3-048 · A2.2 · order · zz-blind-thin-more-3.csv:49

Task: Put the words in order.
word_cards: beach | because | didn't | we | of | to | go | the | wind | the
Key: {"kind": "order", "sentence": "we didn't go to the beach because of the wind", "also": ["because of the wind we didn't go to the beach"]}
- reader 2: another correct answer, not accepted: ["Because of the wind, we didn't go to the beach.; Because of the wind we didn't go to the beach."]

## thinmore3-049 · A2.2 · mcq · zz-blind-thin-more-3.csv:50

Task: Choose the correct option: Your brother works in a bank, ___?
options: don't he | doesn't he | isn't he
Key: {"kind": "mcq", "correct": "doesn't he", "wrong": ["isn't he", "don't he"]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-050 · A2.2 · mcq · zz-blind-thin-more-3.csv:51

Task: Choose the correct option: You didn't call me yesterday, ___?
options: do you | didn't you | did you
Key: {"kind": "mcq", "correct": "did you", "wrong": ["didn't you", "do you"]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-051 · A2.2 · mcq · zz-blind-thin-more-3.csv:52

Task: Choose the correct option: We're late again, ___?
options: isn't it | don't we | aren't we
Key: {"kind": "mcq", "correct": "aren't we", "wrong": ["isn't it", "don't we"]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-052 · A2.2 · gap · zz-blind-thin-more-3.csv:53

Task: Complete the short question at the end: Your parents can speak English, ___ they?
Key: {"kind": "gap", "accepted": [["can't", "cannot"]]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-053 · A2.2 · gap · zz-blind-thin-more-3.csv:54

Task: Complete the short question at the end: It wasn't very expensive, ___ it?
Key: {"kind": "gap", "accepted": [["was"]]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-054 · A2.2 · gap · zz-blind-thin-more-3.csv:55

Task: Complete the short question at the end: Maria lives near you, ___ she?
Key: {"kind": "gap", "accepted": [["doesn't"]]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-055 · A2.2 · text · zz-blind-thin-more-3.csv:56

Task: Add a short question at the end to check you are right: They went to the concert.
Key: {"kind": "text", "accepted": [["They went to the concert, didn't they?"]]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-056 · A2.2 · text · zz-blind-thin-more-3.csv:57

Task: Add a short question at the end to check you are right: You aren't hungry.
Key: {"kind": "text", "accepted": [["You aren't hungry, are you?", "You're not hungry, are you?"]]}
- reader 1: level: Tag questions at A2.2 are on the high side

## thinmore3-062 · A2.2 · text · zz-blind-thin-more-3.csv:63

Task: Ask about the person who did it, with *Who*: Lisa sent me these flowers.
Key: {"kind": "text", "accepted": [["Who sent you these flowers?", "Who sent you the flowers?"]]}
- reader 1: another correct answer, not accepted: ["Who sent me these flowers? (if learner keeps 'me')"]
- reader 2: another correct answer, not accepted: ['Who sent me these flowers?; Who sent these flowers?; Who sent you flowers?']

## thinmore3-063 · A2.2 · text · zz-blind-thin-more-3.csv:64

Task: Ask about the thing, with *What*: Tom ate my sandwich.
Key: {"kind": "text", "accepted": [["What did Tom eat?"]]}
- reader 1: another correct answer, not accepted: ['What did Tom eat of mine?']
- reader 2: another correct answer, not accepted: ['What did Tom eat of mine?; What did Tom eat of yours?']

