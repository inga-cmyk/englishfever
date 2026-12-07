# Blind check mistake1207b: flags for the judge

14 tasks, 2 readers.

## mistake1207b-001 · A2.2 · text · a2-big-1.csv:213

Task: Say the same with *if*: Red and blue make purple. (mix)
Key: {"kind": "text", "accepted": [["If you mix red and blue, you get purple.", "You get purple if you mix red and blue.", "If you mix blue and red, you get purple.", "You get purple if you mix blue and red.", "If you mix red and blue, they make purple.", "They make purple if you mix red and blue.", "If you mix red and blue, it makes purple.", "It makes purple if you mix red and blue.", "If you mix red and blue, you'll get purple.", "You'll get purple if you mix red and blue.", "If red and blue are mixed, they make purple.", "They make purple if red and blue are mixed.", "If you mix red and blue, you make purple.", "You make purple if you mix red and blue.", "you get purple if you mix red and blue.", "you get purple if you mix blue and red.", "they make purple if you mix red and blue.", "it makes purple if you mix red and blue.", "you'll get purple if you mix red and blue.", "they make purple if red and blue are mixed.", "you make purple if you mix red and blue."]]}
- reader 1: another correct answer, not accepted: ['If red and blue mix, they make purple.', 'If red and blue mix, you get purple.']
- reader 1: instruction: Cue (mix) leaves many correct sentences open (subject, verb after the if-clause, clause order); a typed answer will be marked wrong unfairly unless all are accepted.
- reader 2: another correct answer, not accepted: ['If red and blue mix, you get purple.', 'If red and blue mix, they make purple.', 'If you mix red with blue, you get purple.', 'If we mix red and blue, we get purple.']

## mistake1207b-002 · A2.2 · text · a2-big-1.csv:214

Task: Say the same with *if*: Plants die without water. (water)
Key: {"kind": "text", "accepted": [["If you don't water plants, they die.", "Plants die if you don't water them.", "If you don't water them, plants die.", "If plants don't get water, they die.", "If plants don't have water, they die.", "They die if plants don't have water.", "If plants have no water, they die.", "They die if plants have no water.", "If plants don't get any water, they die.", "They die if plants don't get any water.", "If plants get no water, they die.", "They die if plants get no water.", "If a plant doesn't get water, it dies.", "It dies if a plant doesn't get water.", "If you don't give plants water, they die.", "They die if you don't give plants water.", "If there is no water, plants die.", "Plants die if there is no water.", "Plants die if they don't get water.", "they die if you don't water plants.", "plants die if you don't water them.", "they die if plants don't get water.", "they die if plants don't have water.", "they die if plants have no water.", "they die if plants don't get any water.", "they die if plants get no water.", "it dies if a plant doesn't get water.", "they die if you don't give plants water.", "plants die if there is no water.", "If they don't get water, plants die."]]}
- reader 1: another correct answer, not accepted: ["Plants die if they don't have water.", "If a plant doesn't have water, it dies."]
- reader 1: instruction: Cue (water) is ambiguous: noun or verb, so very many correct answers; the intended one is not guessable.
- reader 1: sense: Without water is negative: learner must invent the negative, quite hard for A2.2 with such an open cue.
- reader 2: instruction: Hint (water) is ambiguous: noun or verb; many valid sentences, and 'get/have' is not in the hint.

## mistake1207b-003 · A2.2 · text · a2-big-1.csv:215

Task: Say the same with *if*: In the cold, water turns into ice. (get)
Key: {"kind": "text", "accepted": [["If it gets cold, water turns into ice.", "Water turns into ice if it gets cold.", "If water gets cold, it turns into ice.", "If it gets cold, water becomes ice.", "Water becomes ice if it gets cold.", "If the water gets cold, it turns into ice.", "It turns into ice if the water gets cold.", "If it gets cold, water turns to ice.", "Water turns to ice if it gets cold.", "If it gets cold, water will turn into ice.", "Water will turn into ice if it gets cold.", "If it's cold, water turns into ice.", "Water turns into ice if it's cold.", "If the weather gets cold, water turns into ice.", "Water turns into ice if the weather gets cold.", "If it gets cold, water freezes.", "Water freezes if it gets cold.", "water turns into ice if it gets cold.", "it turns into ice if water gets cold.", "water becomes ice if it gets cold.", "it turns into ice if the water gets cold.", "water turns to ice if it gets cold.", "water will turn into ice if it gets cold.", "water turns into ice if it's cold.", "water turns into ice if the weather gets cold.", "water freezes if it gets cold."]]}
- reader 1: another correct answer, not accepted: ['If water gets very cold, it turns into ice.']
- reader 1: instruction: Cue (get) does not show who gets cold (it / water); several correct subjects.
- reader 2: instruction: 'In the cold' is vague; 'get' alone fits several subjects (it / water / the weather).

## mistake1207b-004 · A2.2 · text · a2-big-1.csv:228

Task: Say the same with *when*: After sunrise, it gets warmer. (the sun / come up)
Key: {"kind": "text", "accepted": [["When the sun comes up, it gets warmer.", "It gets warmer when the sun comes up.", "When the sun rises, it gets warmer.", "It gets warmer when the sun rises.", "When the sun comes up, it gets warm.", "It gets warm when the sun comes up.", "When the sun comes up, it becomes warmer.", "It becomes warmer when the sun comes up.", "When the sun comes up, it's warmer.", "It's warmer when the sun comes up.", "it gets warmer when the sun comes up.", "it gets warmer when the sun rises.", "it gets warm when the sun comes up.", "it becomes warmer when the sun comes up.", "it's warmer when the sun comes up."]]}
- reader 1: instruction: Phrasal verb 'come up' is a bit hard; 'rises' accepted too.

## mistake1207b-005 · A2.2 · text · a2-big-1.csv:248

Task: Say the same with *if*: Help me and I'll help you.
Key: {"kind": "text", "accepted": [["If you help me, I'll help you.", "I'll help you if you help me.", "If you help me, I help you.", "I help you if you help me."]]}
- reader 1: instruction: No cue; fine.
- reader 2: another correct answer, not accepted: ["If you will help me, I'll help you."]
- reader 2: sense: Fine.

## mistake1207b-006 · A2.2 · text · a2-big-1.csv:249

Task: Say the same with *if*: Don't be late, or we'll start without you.
Key: {"kind": "text", "accepted": [["If you're late, we'll start without you.", "We'll start without you if you're late.", "If you're not on time, we'll start without you.", "We'll start without you if you're not on time.", "If you aren't on time, we'll start without you.", "We'll start without you if you aren't on time.", "If you don't come on time, we'll start without you.", "We'll start without you if you don't come on time.", "If you're late, we start without you.", "We start without you if you're late.", "we'll start without you if you're late.", "we'll start without you if you're not on time.", "we'll start without you if you aren't on time.", "we'll start without you if you don't come on time.", "we start without you if you're late."]]}
- reader 1: another correct answer, not accepted: ['If you are late, we are going to start without you.']
- reader 1: instruction: Needs a negative-to-positive switch (Don't be late -> if you are late); no hint, could confuse A2.2.

## mistake1207b-007 · A2.2 · text · a2-big-1.csv:262

Task: Say the same with *if*: Wear a coat, or you'll get cold.
Key: {"kind": "text", "accepted": [["If you don't wear a coat, you'll get cold.", "You'll get cold if you don't wear a coat.", "If you don't wear a coat, you'll be cold.", "You'll be cold if you don't wear a coat.", "If you don't wear a coat, you'll feel cold.", "You'll feel cold if you don't wear a coat.", "If you don't put on a coat, you'll get cold.", "You'll get cold if you don't put on a coat.", "If you don't put a coat on, you'll get cold.", "You'll get cold if you don't put a coat on.", "If you don't wear a coat, you'll catch a cold.", "You'll catch a cold if you don't wear a coat.", "you'll get cold if you don't wear a coat.", "you'll be cold if you don't wear a coat.", "you'll feel cold if you don't wear a coat.", "you'll get cold if you don't put on a coat.", "you'll get cold if you don't put a coat on.", "you'll catch a cold if you don't wear a coat."]]}
- reader 1: another correct answer, not accepted: ["If you don't wear a coat, you get cold."]
- reader 2: another correct answer, not accepted: ["If you don't wear a coat, you get cold."]

## mistake1207b-008 · A2.2 · text · a2-extras-1.csv:109

Task: Say the same with *if*: Press this button and the door opens.
Key: {"kind": "text", "accepted": [["If you press this button, the door opens.", "The door opens if you press this button.", "If you press this button, the door will open.", "The door will open if you press this button.", "If you push this button, the door opens.", "The door opens if you push this button.", "If you push this button, the door will open.", "The door will open if you push this button.", "If this button is pressed, the door opens.", "The door opens if this button is pressed.", "the door opens if you press this button.", "the door will open if you press this button.", "the door opens if you push this button.", "the door will open if you push this button.", "the door opens if this button is pressed."]]}
- reader 1: instruction: Instruction 'say the same with if' hides that this is zero conditional while 5-7 are first; fine but answer with 'will open' is also correct, so both must be accepted.
- reader 2: instruction: Opens vs will open both correct; the instruction does not say which.

## mistake1207b-009 · A2.2 · mcq · a2-extras-1.csv:110

Task: Which sentence is NOT correct?
options: If you heat water, it boils. | If I drink coffee at night, I can't sleep. | If it rains, we stay at home. | If you mix red and white, you gets pink.
Key: {"kind": "mcq", "correct": "If you mix red and white, you gets pink.", "wrong": ["If you heat water, it boils.", "If I drink coffee at night, I can't sleep.", "If it rains, we stay at home."]}
- reader 1: sense: Learner at A2.2 could plausibly write 'you gets' (3rd person -s overgeneralised); fine.
- reader 2: sense: Fine; 'you gets' is a believable slip.

## mistake1207b-010 · A2.2 · text · a2-extras-1.csv:116

Task: Say the same with *if*: Work hard and you'll pass the test.
Key: {"kind": "text", "accepted": [["If you work hard, you'll pass the test.", "You'll pass the test if you work hard.", "If you work hard, you pass the test.", "You pass the test if you work hard.", "you'll pass the test if you work hard.", "you pass the test if you work hard."]]}
- reader 2: another correct answer, not accepted: ["If you study hard, you'll pass the test."]

## mistake1207b-011 · A2.2 · mcq · b1-new-4.csv:197

Task: Which sentence is NOT correct?
options: Are you interested in art? | I was so boring in the long lesson. | The film was very exciting. | I was really tired after the trip.
Key: {"kind": "mcq", "correct": "I was so boring in the long lesson.", "wrong": ["I was really tired after the trip.", "The film was very exciting.", "Are you interested in art?"]}
- reader 1: sense: 'I was so boring' is grammatical English (meaning I was a dull person), so the sentence is not strictly wrong; only intended meaning (bored) makes it wrong. Common learner mistake, but ambiguous without context.
- reader 2: sense: 'I was so boring' is grammatically possible English (meaning I was dull), so it is not strictly wrong; the intended -ing/-ed error is clear only from context. Make it 'I was so bored' vs 'boring' with a clear context.

## mistake1207b-012 · A2.2 · mcq · b1-new-5.csv:69

Task: Which sentence is NOT correct?
options: He arrives always late. | She never drinks coffee. | We usually eat at seven. | I am often tired in the evening.
Key: {"kind": "mcq", "correct": "He arrives always late.", "wrong": ["She never drinks coffee.", "We usually eat at seven.", "I am often tired in the evening."]}
- reader 1: sense: Fine, very common learner error.

## mistake1207b-013 · A2.2 · mcq · comparison-1.csv:21

Task: Which sentence is NOT correct?
options: My brother is taller than me. | This book is more better than the film. | This bag is as heavy as that one. | It's the best café in town.
Key: {"kind": "mcq", "correct": "This book is more better than the film.", "wrong": ["My brother is taller than me.", "It's the best café in town.", "This bag is as heavy as that one."]}
- reader 1: sense: 'taller than me' is correct (informal, standard British); some teachers prefer 'than I am' but not wrong. Fine.
- reader 2: sense: Fine. 'taller than me' is fine (formal: than I).

## mistake1207b-014 · A2.2 · text · conjunctions-1.csv:48

Task: Say the same with *although*: He was ill, but he went to work.
Key: {"kind": "text", "accepted": [["Although he was ill, he went to work.", "He went to work although he was ill.", "Although he felt ill, he went to work.", "He went to work although he felt ill.", "Although he was sick, he went to work.", "He went to work although he was sick.", "Though he was ill, he went to work.", "He went to work though he was ill.", "Even though he was ill, he went to work.", "He went to work even though he was ill.", "he went to work although he was ill.", "he went to work although he felt ill.", "he went to work although he was sick."]]}
- reader 1: another correct answer, not accepted: ['Although he was ill, he still went to work.']
- reader 1: instruction: Cue gives nothing; 'although' is rather high for A2.2 but acceptable. Last-clause reversal 'He went to work although he was ill' must be accepted.
- reader 1: level: 'although' is typically B1; A2.2 borderline.
- reader 2: level: Although is B1 rather than A2.2; a wide jump for this level, though solvable by swapping but for although.

