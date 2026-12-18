# Blind check thinmore4b: flags for the judge

34 tasks, 2 readers.

## thinmore4b-003 · B1.1 · text · thin-more-4.csv:7

Task: Join the sentences with *because*: I couldn't pay. I had left my wallet at home.
Key: {"kind": "text", "accepted": [["I couldn't pay because I had left my wallet at home.", "I couldn't pay because I'd left my wallet at home.", "Because I had left my wallet at home, I couldn't pay.", "Because I'd left my wallet at home, I couldn't pay."]]}
- reader 2: another correct answer, not accepted: ["Because I had left my wallet at home, I couldn't pay. | I could not pay because I had left my wallet at home."]

## thinmore4b-004 · B1.1 · order · thin-more-4.csv:9

Task: Put the words in order.
word_cards: already | to | parents | got | had | my | gone | I | home | when | bed
Key: {"kind": "order", "sentence": "when I got home my parents had already gone to bed", "also": ["my parents had already gone to bed when I got home"]}
- reader 2: another correct answer, not accepted: ['My parents had already gone to bed when I got home. | I got home when my parents had already gone to bed. (less natural)']
- reader 2: instruction: No capital letter or full stop on the cards, so the start of the sentence is not marked; two orders are possible.
- reader 2: level: 11 cards, a little long for the target but acceptable.

## thinmore4b-005 · B1.2 · gap · thin-more-4.csv:10

Task: It ___ (rain) when I ___ (leave) the house, so I ___ (go) back for my umbrella.
Key: {"kind": "gap", "accepted": [["was raining"], ["left", "was leaving"], ["went"]]}
- reader 2: another correct answer, not accepted: ['had been raining / left / went (less natural; changes meaning slightly) | was raining / was leaving / went']

## thinmore4b-008 · B1.2 · gap · thin-more-4.csv:16

Task: We didn't need to buy bread. Dad ___ (already / buy) some.
Key: {"kind": "gap", "accepted": [["had already bought", "'d already bought", "had bought already", "'d bought already"]]}
- reader 2: another correct answer, not accepted: ["had bought already | 'd already bought | has already bought (less natural after the past 'didn't need') | already bought (AmE)"]

## thinmore4b-009 · B1.2 · order · thin-more-4.csv:17

Task: Put the words in order.
word_cards: sat | phone | she | rang | just | the | when | had | down
Key: {"kind": "order", "sentence": "she had just sat down when the phone rang", "also": ["when the phone rang she had just sat down"]}
- reader 1: another correct answer, not accepted: ['The phone rang when she had just sat down.']
- reader 2: another correct answer, not accepted: ['The phone rang when she had just sat down. | When the phone rang she had just sat down.']
- reader 2: instruction: No capital/full stop hint; several orders possible.

## thinmore4b-010 · B1.1 · order · thin-more-4.csv:25

Task: Put the words in order.
word_cards: there | is | the | a | in | cat | garden
Key: {"kind": "order", "sentence": "there is a cat in the garden", "also": ["in the garden there is a cat"]}
- reader 1: level: Too easy for B1.1 (A1 there is).
- reader 2: level: Too easy: A1 grammar (there is), below B1.1.

## thinmore4b-011 · B1.2 · text · thin-more-4.csv:31

Task: Correct the mistake: We waited for a half an hour.
Key: {"kind": "text", "accepted": [["We waited for half an hour.", "We waited half an hour."]]}
- reader 1: another correct answer, not accepted: ['We waited for a half hour. | We waited half an hour.']
- reader 2: another correct answer, not accepted: ['We waited for a half hour. | We waited half an hour. | We waited for a half-hour.']
- reader 2: instruction: Correct 'the mistake': the learner can fix it in more than one way (half an hour / a half hour).

## thinmore4b-012 · B1.2 · gap · thin-more-4.csv:35

Task: Complete the comparison with one word: The ___ you start, the sooner you finish.
Key: {"kind": "gap", "accepted": [["sooner", "earlier"]]}
- reader 2: instruction: The word 'sooner' is repeated in the sentence, so it can simply be copied.

## thinmore4b-013 · B1.2 · text · thin-more-4.csv:39

Task: Say the same with *not as … as*: My flat is smaller than yours.
Key: {"kind": "text", "accepted": [["My flat isn't as big as yours.", "My flat is not as big as yours.", "My flat isn't as large as yours.", "My flat is not as large as yours."]]}
- reader 2: another correct answer, not accepted: ["My flat isn't as big as yours. | My flat is not as large as yours. | My flat is not as roomy as yours. | My flat isn't as large as yours."]
- reader 2: instruction: The adjective is not given; many adjectives (big/large/spacious) fit.

## thinmore4b-014 · B1.2 · order · thin-more-4.csv:41

Task: Put the words in order.
word_cards: you | you | drive | more | fuel | use | faster | the | the
Key: {"kind": "order", "sentence": "the faster you drive the more fuel you use", "also": []}
- reader 2: another correct answer, not accepted: ['The more fuel you use, the faster you drive. (grammatical, but the cause/result is reversed)']
- reader 2: sense: The reversed order is grammatical but illogical.

## thinmore4b-015 · B1.1 · gap · thin-more-4.csv:45

Task: Complete with one word: ___ he is only sixteen, he speaks four languages.
Key: {"kind": "gap", "accepted": [["Although", "Though", "While"]]}
- reader 1: another correct answer, not accepted: ['Though | Even though']

## thinmore4b-016 · B1.1 · text · thin-more-4.csv:46

Task: Join with *however*: The job is well paid. The hours are very long.
Key: {"kind": "text", "accepted": [["The job is well paid. However, the hours are very long.", "The job is well paid; however, the hours are very long.", "The job is well paid. The hours, however, are very long."]]}
- reader 2: another correct answer, not accepted: ['The job is well paid. However, the hours are very long. | The job is well paid; however the hours are very long. | The hours are very long; however, the job is well paid. | The job is well paid, however, the hours... (comma splice, not standard)']

## thinmore4b-017 · B1.1 · text · thin-more-4.csv:47

Task: Rewrite with *because of*: We stayed at home because it was very cold.
Key: {"kind": "text", "accepted": [["We stayed at home because of the cold.", "We stayed at home because of the cold weather.", "Because of the cold, we stayed at home.", "Because of the cold weather, we stayed at home.", "We stayed at home because of the very cold weather.", "Because of the very cold weather, we stayed at home.", "we stayed at home because of the cold.", "we stayed at home because of the cold weather.", "we stayed at home because of the very cold weather."]]}
- reader 2: another correct answer, not accepted: ['Because of the very cold weather, we stayed at home. | We stayed at home because of the cold. | We stayed at home because of the cold weather.']
- reader 2: instruction: Not clear which noun to use for 'it was very cold'; several are fine.

## thinmore4b-018 · B2.2 · gap · thin-more-4.csv:52

Task: The shop gave me the wrong size. If they ___ (check) the label, I ___ (not / have) to come back.
Key: {"kind": "gap", "accepted": [["had checked", "'d checked"], ["wouldn't have had", "would not have had"]]}
- reader 2: another correct answer, not accepted: ["had checked / wouldn't have had | had checked / would not have had to (with 'to' included)"]
- reader 2: instruction: '(not / have) to come back' – 'have' forms are fine but learner must see 'to' is already in the sentence.
- reader 2: level: B2.2 task but third conditional is fairly basic (B1/B2.1); mild.

## thinmore4b-019 · B2.2 · gap · thin-more-4.csv:53

Task: I didn't know you were a vegetarian. I ___ (cook) something else if you ___ (tell) me.
Key: {"kind": "gap", "accepted": [["would have cooked", "'d have cooked", "could have cooked", "might have cooked"], ["had told", "'d told", "had said", "'d said"]]}
- reader 2: another correct answer, not accepted: ["would have cooked / 'd told | 'd have cooked / had told | would've cooked / had told | could have cooked / had told | might have cooked / had told"]

## thinmore4b-020 · B2.2 · text · thin-more-4.csv:54

Task: Start with *If we had*: We didn't book early, so we didn't get tickets.
Key: {"kind": "text", "accepted": [["If we had booked early, we would have got tickets.", "If we had booked early, we would have got the tickets.", "If we had booked early, we 'd have got tickets.", "If we had booked early, we 'd have got the tickets.", "If we had booked early, we could have got tickets.", "If we had booked early, we could have got the tickets.", "If we had booked early, we would have gotten tickets.", "If we had booked early, we would have gotten the tickets.", "If we had booked early, we could have gotten tickets.", "If we had booked early, we could have gotten the tickets.", "If we'd booked early, we would have got tickets.", "If we'd booked early, we would have got the tickets.", "If we'd booked early, we 'd have got tickets.", "If we'd booked early, we 'd have got the tickets.", "If we'd booked early, we could have got tickets.", "If we'd booked early, we could have got the tickets.", "If we'd booked early, we would have gotten tickets.", "If we'd booked early, we would have gotten the tickets.", "If we'd booked early, we could have gotten tickets.", "If we'd booked early, we could have gotten the tickets.", "If we had booked earlier, we would have got tickets.", "If we had booked earlier, we would have got the tickets.", "If we had booked earlier, we 'd have got tickets.", "If we had booked earlier, we 'd have got the tickets.", "If we had booked earlier, we could have got tickets.", "If we had booked earlier, we could have got the tickets.", "If we had booked earlier, we would have gotten tickets.", "If we had booked earlier, we would have gotten the tickets.", "If we had booked earlier, we could have gotten tickets.", "If we had booked earlier, we could have gotten the tickets.", "If we'd booked earlier, we would have got tickets.", "If we'd booked earlier, we would have got the tickets.", "If we'd booked earlier, we 'd have got tickets.", "If we'd booked earlier, we 'd have got the tickets.", "If we'd booked earlier, we could have got tickets.", "If we'd booked earlier, we could have got the tickets.", "If we'd booked earlier, we would have gotten tickets.", "If we'd booked earlier, we would have gotten the tickets.", "If we'd booked earlier, we could have gotten tickets.", "If we'd booked earlier, we could have gotten the tickets.", "We would have got tickets if we had booked early.", "We would have got tickets if we'd booked early.", "We would have got tickets if we had booked earlier.", "We would have got tickets if we'd booked earlier.", "We would have got the tickets if we had booked early.", "We would have got the tickets if we'd booked early.", "We would have got the tickets if we had booked earlier.", "We would have got the tickets if we'd booked earlier.", "We could have got tickets if we had booked early.", "We could have got tickets if we'd booked early.", "We could have got tickets if we had booked earlier.", "We could have got tickets if we'd booked earlier.", "We could have got the tickets if we had booked early.", "We could have got the tickets if we'd booked early.", "We could have got the tickets if we had booked earlier.", "We could have got the tickets if we'd booked earlier.", "we would have got tickets if we had booked early.", "we would have got the tickets if we had booked early.", "we 'd have got tickets if we had booked early.", "we 'd have got the tickets if we had booked early.", "we could have got tickets if we had booked early.", "we could have got the tickets if we had booked early.", "we would have gotten tickets if we had booked early.", "we would have gotten the tickets if we had booked early.", "we could have gotten tickets if we had booked early.", "we could have gotten the tickets if we had booked early.", "we would have got tickets if we'd booked early.", "we would have got the tickets if we'd booked early.", "we 'd have got tickets if we'd booked early.", "we 'd have got the tickets if we'd booked early.", "we could have got tickets if we'd booked early.", "we could have got the tickets if we'd booked early.", "we would have gotten tickets if we'd booked early.", "we would have gotten the tickets if we'd booked early.", "we could have gotten tickets if we'd booked early.", "we could have gotten the tickets if we'd booked early.", "we would have got tickets if we had booked earlier.", "we would have got the tickets if we had booked earlier.", "we 'd have got tickets if we had booked earlier.", "we 'd have got the tickets if we had booked earlier.", "we could have got tickets if we had booked earlier.", "we could have got the tickets if we had booked earlier.", "we would have gotten tickets if we had booked earlier.", "we would have gotten the tickets if we had booked earlier.", "we could have gotten tickets if we had booked earlier.", "we could have gotten the tickets if we had booked earlier.", "we would have got tickets if we'd booked earlier.", "we would have got the tickets if we'd booked earlier.", "we 'd have got tickets if we'd booked earlier.", "we 'd have got the tickets if we'd booked earlier.", "we could have got tickets if we'd booked earlier.", "we could have got the tickets if we'd booked earlier.", "we would have gotten tickets if we'd booked earlier.", "we would have gotten the tickets if we'd booked earlier.", "we could have gotten tickets if we'd booked earlier.", "we could have gotten the tickets if we'd booked earlier."]]}
- reader 1: another correct answer, not accepted: ["If we had booked early, we'd have got tickets. | If we had booked early, we would have gotten tickets."]
- reader 2: another correct answer, not accepted: ["If we had booked early, we would have gotten tickets. | If we had booked early, we'd have got tickets. | If we had booked early, we could have got tickets."]
- reader 2: instruction: Instruction 'start with If we had' leaves out the negative-to-positive switch; fine.

## thinmore4b-021 · B2.2 · text · thin-more-4.csv:55

Task: Start with *If I hadn't*: I missed the bus, so I was late for the interview.
Key: {"kind": "text", "accepted": [["If I hadn't missed the bus, I wouldn't have been late for the interview.", "If I hadn't missed the bus, I would not have been late for the interview.", "If I hadn't missed the bus, I wouldn't have been late.", "If I hadn't missed the bus, I would have been on time for the interview.", "If I hadn't missed the bus, I would have been on time.", "I wouldn't have been late for the interview if I hadn't missed the bus.", "I would not have been late for the interview if I hadn't missed the bus.", "I wouldn't have been late if I hadn't missed the bus.", "I would have been on time for the interview if I hadn't missed the bus.", "I would have been on time if I hadn't missed the bus."]]}
- reader 2: another correct answer, not accepted: ["If I hadn't missed the bus, I would not have been late for the interview. | If I hadn't missed the bus, I'd have been on time for the interview."]

## thinmore4b-023 · B2.2 · text · thin-more-4.csv:62

Task: Report the question. Start with *She wanted to know*: 'Where can I buy a ticket?'
Key: {"kind": "text", "accepted": [["She wanted to know where she could buy a ticket.", "She wanted to know where to buy a ticket.", "She wanted to know where she could buy tickets.", "She wanted to know where she can buy a ticket."]]}
- reader 1: another correct answer, not accepted: ['She wanted to know where I could buy a ticket.']
- reader 1: sense: Pronoun ambiguous (she/I); both fine.
- reader 2: another correct answer, not accepted: ['She wanted to know where I could buy a ticket.']
- reader 2: instruction: Who 'I' refers to is unclear (she or someone else), so 'she' or 'I' both work.

## thinmore4b-024 · B2.2 · text · thin-more-4.csv:63

Task: Report the question. Start with *The manager asked us*: 'Have you finished the report?'
Key: {"kind": "text", "accepted": [["The manager asked us if we had finished the report.", "The manager asked us whether we had finished the report.", "The manager asked us if we'd finished the report.", "The manager asked us whether we'd finished the report.", "If we had finished the report, the manager asked us.", "If we'd finished the report, the manager asked us."]]}
- reader 2: another correct answer, not accepted: ["The manager asked us if we had finished the report. | The manager asked us whether we'd finished the report. | The manager asked us if we'd finished the report. | The manager asked us whether we finished the report (informal)"]

## thinmore4b-025 · B2.2 · order · thin-more-4.csv:65

Task: Put the words in order.
word_cards: on | asked | me | I | whether | could | start | Monday | they
Key: {"kind": "order", "sentence": "they asked me whether I could start on Monday", "also": []}
- reader 2: another correct answer, not accepted: ['They asked me on Monday whether I could start. (different meaning, grammatical)']
- reader 2: instruction: No capital/full stop hint on the first word: 'Monday' and 'I' are capitalised, 'They' is lowercase; two orders possible.

## thinmore4b-026 · B2.2 · gap · thin-more-4.csv:70

Task: Complete with one word: The plan was risky; ___, the board approved it.
Key: {"kind": "gap", "accepted": [["nevertheless", "nonetheless", "however", "still", "yet"]]}
- reader 1: another correct answer, not accepted: ['however | nonetheless | still | yet']
- reader 2: another correct answer, not accepted: ['however | nonetheless | still | yet']

## thinmore4b-027 · B2.2 · text · thin-more-4.csv:71

Task: Rewrite with *in case*: I'll write down your number. I might forget it.
Key: {"kind": "text", "accepted": [["I'll write down your number in case I forget it.", "I'll write your number down in case I forget it.", "I will write down your number in case I forget it.", "In case I forget it, I'll write down your number."]]}
- reader 1: another correct answer, not accepted: ["I'll write down your number in case I might forget it."]
- reader 2: another correct answer, not accepted: ["I will write down your number in case I forget it. | I'll write down your number in case I should forget it. | In case I forget it, I'll write down your number."]

## thinmore4b-028 · B2.2 · text · thin-more-4.csv:72

Task: Join with *therefore*: The software was out of date. The company replaced it.
Key: {"kind": "text", "accepted": [["The software was out of date; therefore, the company replaced it.", "The software was out of date. Therefore, the company replaced it.", "The software was out of date, and therefore the company replaced it.", "The software was out of date; therefore the company replaced it.", "The software was out of date. Therefore the company replaced it.", "The software was out of date. The company therefore replaced it.", "The software was out of date; the company therefore replaced it."]]}
- reader 2: another correct answer, not accepted: ['The software was out of date. Therefore, the company replaced it. | The software was out of date; therefore the company replaced it. | The software was out of date. The company therefore replaced it. | The software was out of date, and the company therefore replaced it.']

## thinmore4b-031 · B2.2 · gap · thin-more-4.csv:78

Task: I'd rather you ___ (not / smoke) in the car, please.
Key: {"kind": "gap", "accepted": [["didn't smoke", "did not smoke"]]}
- reader 2: another correct answer, not accepted: ["did not smoke | wouldn't smoke (less natural but used)"]
- reader 2: instruction: Almost identical to 030 and 033: same structure tested three times.

## thinmore4b-032 · B2.2 · text · thin-more-4.csv:79

Task: Start with *It's about time*: The council should fix the road outside our house.
Key: {"kind": "text", "accepted": [["It's about time the council fixed the road outside our house.", "It's about time the council repaired the road outside our house.", "It is about time the council repaired the road outside our house.", "It is about time the council fixed the road outside our house.", "It's about time the council fixed the road."]]}
- reader 2: another correct answer, not accepted: ["It is about time the council fixed the road outside our house. | It's about time that the council fixed the road outside our house. | It's about time the council should fix the road outside our house (less natural)"]

## thinmore4b-033 · B2.2 · text · thin-more-4.csv:80

Task: Start with *I'd rather you*: Please don't call me after ten.
Key: {"kind": "text", "accepted": [["I'd rather you didn't call me after ten.", "I'd rather you didn't phone me after ten.", "I'd rather you didn't ring me after ten.", "I would rather you didn't call me after ten.", "I'd rather you did not call me after ten.", "I'd rather you didn't call me after 10.", "After ten, I'd rather you didn't call me.", "After ten, I'd rather you didn't phone me.", "After ten, I'd rather you didn't ring me.", "After ten, I would rather you didn't call me.", "After ten, I'd rather you did not call me.", "After 10, I'd rather you didn't call me."]]}
- reader 2: another correct answer, not accepted: ["I'd rather you did not call me after ten. | I would rather you didn't call me after ten. | I'd rather you wouldn't call me after ten. (less natural)"]

## thinmore4b-034 · B2.2 · mcq · thin-more-4.csv:81

Task: Which sentence has a mistake?
options: It's high time we start saving for a car. | It's high time you got a job. | It's high time we went home. | It's about time they repaired the lift.
Key: {"kind": "mcq", "correct": "It's high time we start saving for a car.", "wrong": ["It's high time we went home.", "It's high time you got a job.", "It's about time they repaired the lift."]}
- reader 1: sense: 'It's high time we start' is heard informally; arguably acceptable.
- reader 2: sense: 'It's high time we start' is occasionally heard in informal English, so the 'mistake' is a matter of style; only one option clearly breaks the past-subjunctive rule. Task also near-duplicates the rest of the about time/high time set.

