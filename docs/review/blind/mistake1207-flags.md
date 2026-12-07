# Blind check mistake1207: flags for the judge

36 tasks, 2 readers.

## mistake1207-004 · A2.2 · mcq · a2-big-1.csv:100

Task: Which sentence is NOT correct?
options: I've already read this book. | I have seen that film last week. | Have you ever been to London? | We went to the cinema on Friday.
Key: {"kind": "mcq", "correct": "I have seen that film last week.", "wrong": ["I've already read this book.", "We went to the cinema on Friday.", "Have you ever been to London?"]}
- reader 1: sense: Near-duplicate of 019 (present perfect with last week).

## mistake1207-006 · A2.2 · text · a2-big-1.csv:213

Task: Say the same with *if*: Red and blue make purple.
Key: {"kind": "text", "accepted": [["If you mix red and blue, you get purple.", "You get purple if you mix red and blue.", "If you mix blue and red, you get purple.", "If you mix red and blue, it makes purple.", "If you mix red and blue, they make purple.", "you get purple if you mix red and blue.", "you get purple if you mix blue and red.", "it makes purple if you mix red and blue.", "they make purple if you mix red and blue."]]}
- reader 1: another correct answer, not accepted: [['If red and blue are mixed, they make purple.'], ["If you mix red and blue, you'll get purple."]]
- reader 1: instruction: No verb given: 'mix' (or 'put together') must be guessed, and the learner must also supply 'you'; several valid verbs.
- reader 2: another correct answer, not accepted: ['If you put red and blue together, you get purple.', 'If red and blue are mixed, they make purple.', 'If red and blue mix, they make purple.']
- reader 2: instruction: Open task: the source sentence has no verb to copy (mix/put together/get), so many correct sentences are possible; the checker cannot predict them all. 'Say the same' is unnatural, and the learner must invent the verb.

## mistake1207-007 · A2.2 · text · a2-big-1.csv:214

Task: Say the same with *if*: Plants die without water. (water)
Key: {"kind": "text", "accepted": [["If you don't water plants, they die.", "Plants die if you don't water them.", "If you don't water them, plants die.", "If plants don't get water, they die.", "they die if you don't water plants.", "plants die if you don't water them.", "they die if plants don't get water."]]}
- reader 1: another correct answer, not accepted: [["If plants don't have water, they die."], ["If plants don't get any water, they die."], ["If a plant doesn't get water, it dies."], ['If plants have no water, they die.']]
- reader 2: another correct answer, not accepted: [["If plants don't have water, they die."], ['If plants have no water, they die.'], ["If plants don't get any water, they die."], ['If there is no water, plants die.'], ["If you don't give plants water, they die."], ["If a plant doesn't get water, it dies."], ["Plants die if they don't get water."]]
- reader 2: instruction: The cue '(water)' does not say which verb to use (get/have/give); many answers fit. Learner must also remember to make it negative.

## mistake1207-008 · A2.2 · text · a2-big-1.csv:215

Task: Say the same with *if*: In the cold, water turns into ice. (get)
Key: {"kind": "text", "accepted": [["If it gets cold, water turns into ice.", "Water turns into ice if it gets cold.", "If water gets cold, it turns into ice.", "water turns into ice if it gets cold.", "it turns into ice if water gets cold."]]}
- reader 1: another correct answer, not accepted: [['If it gets cold, water becomes ice.'], ['If the water gets cold, it turns into ice.']]
- reader 2: another correct answer, not accepted: ["If it's cold, water turns into ice.", 'If the weather gets cold, water turns into ice.', 'If it gets cold, water freezes.', 'If it gets cold, water turns to ice.', 'If it gets cold, water will turn into ice.']
- reader 2: instruction: The cue (get) is clear, but 'it' vs 'water' as subject both work.

## mistake1207-009 · A2.2 · text · a2-big-1.csv:228

Task: Say the same with *when*: After sunrise, it gets warmer. (the sun / come up)
Key: {"kind": "text", "accepted": [["When the sun comes up, it gets warmer.", "It gets warmer when the sun comes up.", "it gets warmer when the sun comes up."]]}
- reader 1: another correct answer, not accepted: [['When the sun rises, it gets warmer.'], ['When the sun comes up, it gets warm.'], ['When the sun comes up, it becomes warmer.']]
- reader 2: another correct answer, not accepted: ['When the sun comes up, it becomes warmer.', 'When the sun comes up, it gets warm.', "When the sun comes up, it's warmer."]
- reader 2: level: 'comes up' for sunrise is natural; fine for A2.2.

## mistake1207-010 · A2.2 · text · a2-big-1.csv:248

Task: Say the same with *if*: Help me and I'll help you.
Key: {"kind": "text", "accepted": [["If you help me, I'll help you.", "I'll help you if you help me."]]}
- reader 1: level: Imperative + and transformation is borderline B1.
- reader 2: another correct answer, not accepted: ['If you help me, I help you.']

## mistake1207-011 · A2.2 · text · a2-big-1.csv:249

Task: Say the same with *if*: Don't be late, or we'll start without you.
Key: {"kind": "text", "accepted": [["If you're late, we'll start without you.", "We'll start without you if you're late.", "we'll start without you if you're late."]]}
- reader 1: another correct answer, not accepted: [["If you're not on time, we'll start without you."]]
- reader 1: instruction: Learner must turn an imperative + 'or' into a negative-free if-clause; slightly tricky but doable; 'be late' to 'if you're late' is clear.
- reader 1: level: Imperative + 'or' transformation is more B1 than A2.2.
- reader 2: another correct answer, not accepted: ["If you aren't on time, we'll start without you.", "If you're not on time, we'll start without you.", "If you don't come on time, we'll start without you.", "If you're late, we start without you."]
- reader 2: instruction: The learner must turn a negative imperative into a positive 'if you're late', not obvious at A2.2; 'if you are late' vs 'if you aren't on time' both fine.

## mistake1207-012 · A2.2 · text · a2-big-1.csv:262

Task: Say the same with *if*: Wear a coat, or you'll get cold.
Key: {"kind": "text", "accepted": [["If you don't wear a coat, you'll get cold.", "You'll get cold if you don't wear a coat.", "you'll get cold if you don't wear a coat."]]}
- reader 1: another correct answer, not accepted: [["If you don't wear a coat, you'll be cold."]]
- reader 1: instruction: Needs negation ('don't wear'); not obvious from 'Say the same with if', but clear enough.
- reader 1: level: Imperative + 'or' transformation is more B1 than A2.2.
- reader 2: another correct answer, not accepted: ["If you don't wear a coat, you'll be cold.", "If you don't wear a coat, you'll feel cold.", "If you don't put on a coat, you'll get cold.", "If you don't wear a coat, you'll catch a cold."]

## mistake1207-015 · A2.1 · mcq · a2-extras-1.csv:29

Task: Which sentence is NOT correct?
options: She is wait for the bus. | I'm reading a good book. | They are watching TV. | Is it raining outside?
Key: {"kind": "mcq", "correct": "She is wait for the bus.", "wrong": ["They are watching TV.", "I'm reading a good book.", "Is it raining outside?"]}
- reader 2: sense: 'is wait' is an unlikely learner error; more typical is 'She wait for the bus' or 'She is waiting for the bus'. Mildly artificial.

## mistake1207-019 · A2.2 · mcq · a2-extras-1.csv:70

Task: Which sentence is NOT correct?
options: Have you ever been to Italy? | I have been to Spain last year. | She visited Rome in May. | We've lived here for five years.
Key: {"kind": "mcq", "correct": "I have been to Spain last year.", "wrong": ["We've lived here for five years.", "She visited Rome in May.", "Have you ever been to Italy?"]}
- reader 1: sense: Near-duplicate of 004 (present perfect with a finished time).

## mistake1207-021 · A2.2 · mcq · a2-extras-1.csv:94

Task: Which sentence is NOT correct?
options: The boxes is packed by hand. | These shirts are made in Portugal. | The machine is turned off at night. | These cars are tested every week.
Key: {"kind": "mcq", "correct": "The boxes is packed by hand.", "wrong": ["These shirts are made in Portugal.", "The machine is turned off at night.", "These cars are tested every week."]}
- reader 2: level: Present passive at A2.2 is above level (usually B1); 'packed by hand' vocabulary is also B1-ish.

## mistake1207-022 · A2.2 · mcq · a2-extras-1.csv:103

Task: Which sentence is NOT correct?
options: My bike was stolen yesterday. | The castle was build in 1200. | The bridge was opened in May. | The walls were painted white.
Key: {"kind": "mcq", "correct": "The castle was build in 1200.", "wrong": ["My bike was stolen yesterday.", "The walls were painted white.", "The bridge was opened in May."]}
- reader 2: level: Past passive at A2.2 is above level (usually B1); 'castle', 'bridge', 'walls' fine.
- reader 2: sense: 'was build' is a plausible error but is closer to a spelling/form slip than a grammar-point error.

## mistake1207-023 · A2.2 · text · a2-extras-1.csv:109

Task: Say the same with *if*: Press this button and the door opens.
Key: {"kind": "text", "accepted": [["If you press this button, the door opens.", "The door opens if you press this button.", "the door opens if you press this button."]]}
- reader 1: another correct answer, not accepted: [['If you press this button, the door will open.'], ["If you press this button, the door'll open."]]
- reader 2: another correct answer, not accepted: ['If you push this button, the door opens.', 'If this button is pressed, the door opens.', 'If you press this button, the door will open.']

## mistake1207-024 · A2.2 · mcq · a2-extras-1.csv:110

Task: Which sentence is NOT correct?
options: When you mix black and white, you get grey. | If you mix blue and yellow, you get green. | If you heat water, it boils. | If you mix red and white, you gets pink.
Key: {"kind": "mcq", "correct": "If you mix red and white, you gets pink.", "wrong": ["If you heat water, it boils.", "If you mix blue and yellow, you get green.", "When you mix black and white, you get grey."]}
- reader 1: sense: Option A uses 'when' in an if-themed set, harmless (also correct).
- reader 2: sense: Option 1 uses 'When' where the others use 'If'; harmless but may distract. Plausible error.

## mistake1207-025 · A2.2 · text · a2-extras-1.csv:116

Task: Say the same with *if*: Work hard and you'll pass the test.
Key: {"kind": "text", "accepted": [["If you work hard, you'll pass the test.", "You'll pass the test if you work hard.", "you'll pass the test if you work hard."]]}
- reader 1: level: 'Work hard and you'll pass' to if is borderline B1.
- reader 2: another correct answer, not accepted: ['If you work hard, you pass the test.', "If you study hard, you'll pass the test."]

## mistake1207-027 · A2.2 · mcq · a2-mistakes-1.csv:9

Task: Which sentence is NOT correct?
options: We discussed the plan at lunch. | She joined to the team last year. | We are waiting for Anna. | This bag belongs to me.
Key: {"kind": "mcq", "correct": "She joined to the team last year.", "wrong": ["We discussed the plan at lunch.", "We are waiting for Anna.", "This bag belongs to me."]}
- reader 2: level: 'discussed', 'joined', 'belongs to' are B1 vocabulary; A2.2 borderline.

## mistake1207-028 · A2.2 · mcq · a2-mistakes-1.csv:10

Task: Which sentence is NOT correct?
options: We talked about the trip. | I paid for the tickets. | He is good at tennis. | It depends from the weather.
Key: {"kind": "mcq", "correct": "It depends from the weather.", "wrong": ["We talked about the trip.", "He is good at tennis.", "I paid for the tickets."]}
- reader 2: level: 'depends' is B1 vocabulary; A2.2 borderline.

## mistake1207-029 · A2.1 · mcq · a2-mistakes-1.csv:39

Task: Which sentence is NOT correct?
options: Our teacher lives in Riga. | My parents work in a bank. | Anna goes to the gym every day. | My friends lives near the school.
Key: {"kind": "mcq", "correct": "My friends lives near the school.", "wrong": ["My parents work in a bank.", "Anna goes to the gym every day.", "Our teacher lives in Riga."]}
- reader 1: sense: Same error type as 013 (3rd person -s) ; fine but repetitive.

## mistake1207-031 · A2.2 · mcq · b1-new-4.csv:197

Task: Which sentence is NOT correct?
options: The children found the museum bored. | Are you interested in art? | I was really tired after the trip. | The film was very exciting.
Key: {"kind": "mcq", "correct": "The children found the museum bored.", "wrong": ["I was really tired after the trip.", "The film was very exciting.", "Are you interested in art?"]}
- reader 1: level: 'found the museum bored' (find + object + adjective) is B1/B2 structure; 'bored/boring' is more usual at A2.
- reader 1: sense: Learner error is believable, but the wrong sentence is odd in meaning even if corrected ('found the museum boring').
- reader 2: level: 'found + object + adjective' is B1+, above A2.2; 'bored/boring' contrast is also usually B1.
- reader 2: sense: Unusual construction; a learner is more likely to write 'The museum was bored' or 'I am boring'. Slightly contrived.

## mistake1207-032 · A2.2 · mcq · b1-new-5.csv:69

Task: Which sentence is NOT correct?
options: I am often tired in the evening. | We usually eat at seven. | She never drinks coffee. | He late always arrives.
Key: {"kind": "mcq", "correct": "He late always arrives.", "wrong": ["She never drinks coffee.", "We usually eat at seven.", "I am often tired in the evening."]}
- reader 2: sense: Nobody writes this: it is scrambled word order, not a believable learner mistake (typical error is 'He arrives always late'). Option 'He late always arrives' is also nearly ungrammatical gibberish.

## mistake1207-033 · A2.2 · mcq · b1-new-5.csv:156

Task: Which sentence is NOT correct?
options: I didn't see anybody at the door. | Is there anything in the fridge? | She didn't say nothing. | Nobody called me today.
Key: {"kind": "mcq", "correct": "She didn't say nothing.", "wrong": ["I didn't see anybody at the door.", "Nobody called me today.", "Is there anything in the fridge?"]}
- reader 1: level: Double negative error is plausible, but 'nothing' in negatives is B1 point.
- reader 1: sense: 'didn't say nothing' is non-standard rather than a typical learner slip; fine.

## mistake1207-034 · A2.2 · mcq · comparison-1.csv:21

Task: Which sentence is NOT correct?
options: My brother is taller than me. | It's the best café in town. | This is the more interesting book in the shop. | This bag is as heavy as that one.
Key: {"kind": "mcq", "correct": "This is the more interesting book in the shop.", "wrong": ["My brother is taller than me.", "It's the best café in town.", "This bag is as heavy as that one."]}
- reader 1: a wrong option that fits: Option 'the more interesting book' is correct if two books are compared ('the more interesting of the two'); without that it is wrong, but a learner may hesitate.
- reader 1: sense: See wrong_options_that_fit.

## mistake1207-035 · A2.2 · text · conjunctions-1.csv:48

Task: Say the same with *although*: He was ill, but he went to work.
Key: {"kind": "text", "accepted": [["Although he was ill, he went to work.", "He went to work although he was ill.", "he went to work although he was ill."]]}
- reader 1: another correct answer, not accepted: [['Although he felt ill, he went to work.'], ['Although he was sick, he went to work.']]
- reader 1: level: 'although' is B1 rather than A2.2; also the answer is nearly a direct swap.
- reader 2: another correct answer, not accepted: ['Even though he was ill, he went to work.', 'Though he was ill, he went to work.']
- reader 2: instruction: Nearly a mechanical swap (drop 'but', add 'although', reorder); answer is almost given.
- reader 2: level: 'although' is B1, above A2.2.

