# Blind check thinmore4: flags for the judge

80 tasks, 2 readers.

## thinmore4-001 · B1.1 · mcq · zz-blind-thin-more-4.csv:2

Task: Choose the correct option: When we got to the station, the train ___. We had to wait an hour for the next one.
options: has left | was leaving | had left
Key: {"kind": "mcq", "correct": "had left", "wrong": ["has left", "was leaving"]}
- reader 1: a wrong option that fits: was leaving (weak)
- reader 2: a wrong option that fits: was leaving (weak: fits if the train was just departing)

## thinmore4-004 · B1.1 · gap · zz-blind-thin-more-4.csv:5

Task: Anna was nervous on the plane. She ___ (never / fly) before.
Key: {"kind": "gap", "accepted": [["had never flown", "'d never flown"]]}
- reader 2: another correct answer, not accepted: ['had not flown']

## thinmore4-006 · B1.1 · text · zz-blind-thin-more-4.csv:7

Task: Join the sentences with *because*: I couldn't pay. I had left my wallet at home.
Key: {"kind": "text", "accepted": [["I couldn't pay because I had left my wallet at home.", "I couldn't pay because I'd left my wallet at home.", "Because I had left my wallet at home, I couldn't pay.", "Because I'd left my wallet at home, I couldn't pay."]]}
- reader 2: another correct answer, not accepted: ["I couldn't pay because I'd left my wallet at home. | Because I had left my wallet at home, I couldn't pay."]

## thinmore4-008 · B1.1 · order · zz-blind-thin-more-4.csv:9

Task: Put the words in order.
word_cards: bed | home | I | parents | got | when | gone | my | already | to | had
Key: {"kind": "order", "sentence": "when I got home my parents had already gone to bed", "also": ["my parents had already gone to bed when I got home"]}
- reader 2: another correct answer, not accepted: ['My parents had already gone to bed when I got home. | When I got to bed my parents had already gone home (grammatical but odd)']

## thinmore4-009 · B1.2 · gap · zz-blind-thin-more-4.csv:10

Task: It ___ (rain) when I ___ (leave) the house, so I ___ (go) back for my umbrella.
Key: {"kind": "gap", "accepted": [["was raining"], ["left"], ["went"]]}
- reader 1: another correct answer, not accepted: ['was raining / had left / went']
- reader 2: another correct answer, not accepted: ['was raining / left / had to go | was raining / was leaving / went']

## thinmore4-011 · B1.2 · mcq · zz-blind-thin-more-4.csv:12

Task: Choose the correct option: The sun was shining and the birds ___ when I woke up.
options: sang | were singing | had sung
Key: {"kind": "mcq", "correct": "were singing", "wrong": ["had sung", "sang"]}
- reader 1: a wrong option that fits: sang
- reader 2: a wrong option that fits: sang

## thinmore4-014 · B1.2 · mcq · zz-blind-thin-more-4.csv:15

Task: Choose the correct option: Mark wasn't at the meeting. He ___ home ten minutes before it started.
options: was going | had gone | has gone
Key: {"kind": "mcq", "correct": "had gone", "wrong": ["has gone", "was going"]}
- reader 2: a wrong option that fits: was going

## thinmore4-015 · B1.2 · gap · zz-blind-thin-more-4.csv:16

Task: We didn't need to buy bread. Dad ___ (already / buy) some.
Key: {"kind": "gap", "accepted": [["had already bought", "'d already bought"]]}
- reader 2: another correct answer, not accepted: ['had bought already']

## thinmore4-016 · B1.2 · order · zz-blind-thin-more-4.csv:17

Task: Put the words in order.
word_cards: when | had | she | sat | the | just | down | rang | phone
Key: {"kind": "order", "sentence": "she had just sat down when the phone rang", "also": ["when the phone rang she had just sat down"]}
- reader 2: another correct answer, not accepted: ['The phone rang when she had just sat down. | When the phone rang, she had just sat down. | When she had just sat down, the phone rang.']

## thinmore4-024 · B1.1 · order · zz-blind-thin-more-4.csv:25

Task: Put the words in order.
word_cards: garden | a | is | cat | the | there | in
Key: {"kind": "order", "sentence": "there is a cat in the garden", "also": []}
- reader 2: another correct answer, not accepted: ['In the garden there is a cat.']

## thinmore4-030 · B1.2 · text · zz-blind-thin-more-4.csv:31

Task: Correct the mistake: We waited for a half hour.
Key: {"kind": "text", "accepted": [["We waited for half an hour.", "We waited half an hour."]]}
- reader 1: another correct answer, not accepted: ['We waited half an hour. | We waited for a half hour (US)']
- reader 1: sense: 'a half hour' is correct in US English, so the 'mistake' is variety-dependent
- reader 2: another correct answer, not accepted: ['We waited half an hour. | We waited for a half hour (correct in American English)']
- reader 2: instruction: Marks 'a half hour' as a mistake, but it is acceptable in American English.

## thinmore4-034 · B1.2 · gap · zz-blind-thin-more-4.csv:35

Task: Complete the comparison with one word: The ___ you start, the sooner you finish.
Key: {"kind": "gap", "accepted": [["sooner", "earlier"]]}
- reader 1: instruction: 'earlier' and 'sooner' both fit; unclear which is wanted
- reader 2: another correct answer, not accepted: ['sooner | quicker | faster (weaker)']

## thinmore4-038 · B1.2 · text · zz-blind-thin-more-4.csv:39

Task: Say the same with *not as … as*: My flat is smaller than yours.
Key: {"kind": "text", "accepted": [["My flat isn't as big as yours.", "My flat is not as big as yours.", "My flat isn't as large as yours.", "My flat is not as large as yours."]]}
- reader 1: another correct answer, not accepted: ["My flat isn't as large as yours. | My flat is not as big as yours."]
- reader 2: another correct answer, not accepted: ["My flat isn't as large as yours. | any adjective meaning big"]
- reader 2: instruction: Open-ended: the adjective is not given, many answers possible.

## thinmore4-040 · B1.2 · order · zz-blind-thin-more-4.csv:41

Task: Put the words in order.
word_cards: the | use | more | drive | faster | the | you | fuel | you
Key: {"kind": "order", "sentence": "the faster you drive the more fuel you use", "also": []}
- reader 2: another correct answer, not accepted: ['The more fuel you use, the faster you drive (grammatical but illogical)']
- reader 2: sense: Second order is grammatical though illogical.

## thinmore4-044 · B1.1 · gap · zz-blind-thin-more-4.csv:45

Task: Complete with one word: ___ he is only sixteen, he speaks four languages.
Key: {"kind": "gap", "accepted": [["Although", "Though", "While"]]}
- reader 1: another correct answer, not accepted: ['Though | While | Even though']
- reader 2: another correct answer, not accepted: ['Though | While | Whereas (less natural) | Even though is two words']

## thinmore4-045 · B1.1 · text · zz-blind-thin-more-4.csv:46

Task: Join with *however*: The job is well paid. The hours are very long.
Key: {"kind": "text", "accepted": [["The job is well paid. However, the hours are very long.", "The job is well paid; however, the hours are very long.", "The job is well paid. The hours, however, are very long."]]}
- reader 1: instruction: gives the answer away: 'however' is named
- reader 2: another correct answer, not accepted: ['The job is well paid. However, the hours are very long. | The job is well paid, however, the hours... (comma splice, no)']

## thinmore4-046 · B1.1 · text · zz-blind-thin-more-4.csv:47

Task: Rewrite with *because of*: We stayed at home because it was very cold.
Key: {"kind": "text", "accepted": [["We stayed at home because of the cold.", "We stayed at home because of the cold weather.", "Because of the cold, we stayed at home.", "Because of the cold weather, we stayed at home.", "we stayed at home because of the cold.", "we stayed at home because of the cold weather."]]}
- reader 1: another correct answer, not accepted: ['We stayed at home because of the very cold weather.']
- reader 1: instruction: names the form (because of); only restructuring needed
- reader 2: another correct answer, not accepted: ['We stayed at home because of the very cold weather. | Because of the cold weather, we stayed at home.']

## thinmore4-051 · B2.2 · gap · zz-blind-thin-more-4.csv:52

Task: The shop gave me the wrong size. If they ___ (check) the label, I ___ (not / have) to come back.
Key: {"kind": "gap", "accepted": [["had checked", "'d checked"], ["wouldn't have had", "would not have had"]]}
- reader 2: another correct answer, not accepted: ["wouldn't have had | had checked / would never have had"]

## thinmore4-052 · B2.2 · gap · zz-blind-thin-more-4.csv:53

Task: I didn't know you were a vegetarian. I ___ (cook) something else if you ___ (tell) me.
Key: {"kind": "gap", "accepted": [["would have cooked", "'d have cooked", "could have cooked", "might have cooked"], ["had told", "'d told"]]}
- reader 2: another correct answer, not accepted: ["'d have cooked / had told | could have cooked / had told | would have cooked / had said"]

## thinmore4-053 · B2.2 · text · zz-blind-thin-more-4.csv:54

Task: Write one sentence with if: The tickets sold out because we didn't book early.
Key: {"kind": "text", "accepted": [["If we had booked early, the tickets wouldn't have sold out.", "If we'd booked early, we would have got tickets.", "If we had booked early, we would have got tickets.", "If we had booked early, we would have got the tickets.", "If we had booked early, we could have got tickets.", "If we had booked earlier, we would have got tickets.", "We would have got tickets if we had booked early.", "If we had booked early, we wouldn't have missed the tickets.", "the tickets wouldn't have sold out if we had booked early.", "we would have got tickets if we'd booked early.", "we would have got tickets if we had booked early.", "we would have got the tickets if we had booked early.", "we could have got tickets if we had booked early.", "we would have got tickets if we had booked earlier.", "we wouldn't have missed the tickets if we had booked early."]]}
- reader 2: another correct answer, not accepted: ["The tickets wouldn't have sold out if we had booked early. | could/might variants"]

## thinmore4-054 · B2.2 · text · zz-blind-thin-more-4.csv:55

Task: Start with *If I hadn't*: I missed the bus, so I was late for the interview.
Key: {"kind": "text", "accepted": [["If I hadn't missed the bus, I wouldn't have been late for the interview.", "If I hadn't missed the bus, I would not have been late for the interview.", "If I hadn't missed the bus, I wouldn't have been late.", "I wouldn't have been late for the interview if I hadn't missed the bus.", "I would not have been late for the interview if I hadn't missed the bus.", "I wouldn't have been late if I hadn't missed the bus."]]}
- reader 2: another correct answer, not accepted: ["If I hadn't missed the bus, I would have been on time for the interview. | might not have been late"]

## thinmore4-057 · B2.2 · mcq · zz-blind-thin-more-4.csv:58

Task: 'Have you ever worked abroad?' Which sentence reports the interviewer's question?
options: She asked whether I had ever worked abroad. | She asked whether I have ever worked abroad before. | She asked whether had I ever worked abroad.
Key: {"kind": "mcq", "correct": "She asked whether I had ever worked abroad.", "wrong": ["She asked whether had I ever worked abroad.", "She asked whether I have ever worked abroad before."]}
- reader 1: sense: 'before' in a wrong option is a clue

## thinmore4-061 · B2.2 · text · zz-blind-thin-more-4.csv:62

Task: Report the question. Start with *She wanted to know*: 'Where can I buy a ticket?'
Key: {"kind": "text", "accepted": [["She wanted to know where she could buy a ticket.", "She wanted to know where to buy a ticket.", "She wanted to know where she could buy tickets."]]}
- reader 2: another correct answer, not accepted: ['She wanted to know where she can buy a ticket. | where to buy a ticket']

## thinmore4-062 · B2.2 · text · zz-blind-thin-more-4.csv:63

Task: Report the question. Start with *The manager asked us*: 'Have you finished the report?'
Key: {"kind": "text", "accepted": [["The manager asked us if we had finished the report.", "The manager asked us whether we had finished the report.", "The manager asked us if we'd finished the report.", "The manager asked us whether we'd finished the report.", "If we had finished the report, the manager asked us.", "If we'd finished the report, the manager asked us."]]}
- reader 2: another correct answer, not accepted: ['The manager asked us if we had finished the report. | if we finished']

## thinmore4-064 · B2.2 · order · zz-blind-thin-more-4.csv:65

Task: Put the words in order.
word_cards: me | on | Monday | they | asked | whether | I | start | could
Key: {"kind": "order", "sentence": "they asked me whether I could start on Monday", "also": []}
- reader 1: answer not accepted: They asked whether I could start on Monday.
- reader 1: another correct answer, not accepted: ['On Monday they asked whether I could start.']
- reader 2: another correct answer, not accepted: ['I asked ... no; They asked me whether I could start on Monday only']
- the readers disagree

## thinmore4-069 · B2.2 · gap · zz-blind-thin-more-4.csv:70

Task: Complete with one word: The plan was risky; ___, the board approved it.
Key: {"kind": "gap", "accepted": [["nevertheless", "nonetheless", "however", "still"]]}
- reader 1: another correct answer, not accepted: ['nevertheless | nonetheless | still']
- reader 2: another correct answer, not accepted: ['nevertheless | nonetheless | even so | still | yet']

## thinmore4-070 · B2.2 · text · zz-blind-thin-more-4.csv:71

Task: Rewrite with *in case*: I'll write down your number. I might forget it.
Key: {"kind": "text", "accepted": [["I'll write down your number in case I forget it.", "I'll write your number down in case I forget it.", "I will write down your number in case I forget it.", "In case I forget it, I'll write down your number."]]}
- reader 2: another correct answer, not accepted: ["I'll write your number down in case I forget it. | in case I might forget it"]

## thinmore4-071 · B2.2 · text · zz-blind-thin-more-4.csv:72

Task: Join with *therefore*: The software was out of date. The company replaced it.
Key: {"kind": "text", "accepted": [["The software was out of date; therefore, the company replaced it.", "The software was out of date. Therefore, the company replaced it.", "The software was out of date, and therefore the company replaced it.", "The software was out of date; therefore the company replaced it.", "The software was out of date. Therefore the company replaced it."]]}
- reader 2: another correct answer, not accepted: ['The software was out of date. Therefore, the company replaced it. | The company therefore replaced it.']

## thinmore4-073 · B2.2 · mcq · zz-blind-thin-more-4.csv:74

Task: Choose the correct option: It's almost midnight. It's time we ___ home.
options: will go | go | went
Key: {"kind": "mcq", "correct": "went", "wrong": ["go", "will go"]}
- reader 1: a wrong option that fits: go (informal, non-standard)
- reader 1: sense: 'It's time we go' is heard informally but nonstandard

## thinmore4-075 · B2.2 · mcq · zz-blind-thin-more-4.csv:76

Task: Choose the correct option: I'd rather you ___ the window. It's freezing.
options: didn't open | don't open | not to open
Key: {"kind": "mcq", "correct": "didn't open", "wrong": ["don't open", "not to open"]}
- reader 2: a wrong option that fits: don't open

## thinmore4-077 · B2.2 · gap · zz-blind-thin-more-4.csv:78

Task: I'd rather you ___ (not / smoke) in the car, please.
Key: {"kind": "gap", "accepted": [["didn't smoke", "did not smoke"]]}
- reader 2: another correct answer, not accepted: ["did not smoke | don't smoke (informal)"]

## thinmore4-078 · B2.2 · text · zz-blind-thin-more-4.csv:79

Task: Start with *It's about time*: The council should fix the road outside our house.
Key: {"kind": "text", "accepted": [["It's about time the council fixed the road outside our house.", "It is about time the council fixed the road outside our house.", "It's about time the council fixed the road."]]}
- reader 2: another correct answer, not accepted: ["It's about time the council repaired the road outside our house."]

## thinmore4-079 · B2.2 · text · zz-blind-thin-more-4.csv:80

Task: Start with *I'd rather you*: Please don't call me after ten.
Key: {"kind": "text", "accepted": [["I'd rather you didn't call me after ten.", "I would rather you didn't call me after ten.", "I'd rather you did not call me after ten.", "I'd rather you didn't call me after 10.", "After ten, I'd rather you didn't call me.", "After ten, I would rather you didn't call me.", "After ten, I'd rather you did not call me.", "After 10, I'd rather you didn't call me."]]}
- reader 2: another correct answer, not accepted: ["I'd rather you didn't phone/ring me after ten."]

## thinmore4-080 · B2.2 · mcq · zz-blind-thin-more-4.csv:81

Task: Which sentence has a mistake?
options: It's high time you got a job. | It's high time we start saving for a car. | It's about time they repaired the lift. | It's high time we went home.
Key: {"kind": "mcq", "correct": "It's high time we start saving for a car.", "wrong": ["It's high time we went home.", "It's high time you got a job.", "It's about time they repaired the lift."]}
- reader 1: sense: 'high time we start' is the only mistake; some speakers accept it

