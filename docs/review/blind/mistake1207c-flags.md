# Blind check mistake1207c: flags for the judge

8 tasks, 2 readers.

## mistake1207c-001 · A2.2 · text · a2-big-1.csv:213

Task: Say the same with *if*: Red and blue make purple. Start with *If you mix*:
Key: {"kind": "text", "accepted": [["If you mix red and blue, you get purple.", "If you mix blue and red, you get purple.", "If you mix red with blue, you get purple.", "If you mix red and blue, you'll get purple.", "If you mix red and blue, they make purple.", "If you mix red and blue, it makes purple.", "If you mix red and blue, you make purple.", "you get purple if you mix red and blue.", "you get purple if you mix blue and red.", "you get purple if you mix red with blue.", "you'll get purple if you mix red and blue.", "they make purple if you mix red and blue.", "it makes purple if you mix red and blue.", "you make purple if you mix red and blue."]]}
- reader 1: another correct answer, not accepted: ['If you mix blue and red, they make purple.', 'If you mix red and blue, it will be purple.']
- reader 1: instruction: Needs 'you get' vs 'make': several valid completions; the start 'If you mix' partly gives the answer, but acceptable.
- reader 2: instruction: Start words 'If you mix' give away the verb and subject; only the ending is left.
- reader 2: sense: Zero conditional of general fact; first-conditional 'you'll get' is also acceptable though less natural. Capital letters in Red/Blue vary.

## mistake1207c-002 · A2.2 · text · a2-big-1.csv:214

Task: Say the same with *if*: Plants die without water. Start with *If plants don't*:
Key: {"kind": "text", "accepted": [["If plants don't get water, they die.", "If plants don't have water, they die.", "If plants don't get any water, they die.", "If plants don't have any water, they die.", "If plants don't get water, they'll die.", "If plants don't have water, they'll die.", "they die if plants don't get water.", "they die if plants don't have water.", "they die if plants don't get any water.", "they die if plants don't have any water.", "they'll die if plants don't get water.", "they'll die if plants don't have water."]]}
- reader 1: another correct answer, not accepted: ["If plants don't get water, they don't live.", "If plants don't get enough water, they die."]
- reader 1: instruction: 'Die' vs 'will die' both fine; learner must choose a verb (get/have/drink) not given: open-ended.
- reader 2: another correct answer, not accepted: ["If plants don't get enough water, they die."]
- reader 2: instruction: Start 'If plants don't' gives the negative form away.
- reader 2: sense: Open: many verbs fit after don't (get, have, drink, receive); marking will miss some.

## mistake1207c-003 · A2.2 · text · a2-big-1.csv:215

Task: Say the same with *if*: In the cold, water turns into ice. Start with *If water*:
Key: {"kind": "text", "accepted": [["If water gets cold, it turns into ice.", "If water gets very cold, it turns into ice.", "If water gets cold, it turns to ice.", "If water gets cold, it becomes ice.", "If water gets cold, it freezes.", "If water gets cold, it will turn into ice.", "If water is cold, it turns into ice.", "it turns into ice if water gets cold.", "it turns into ice if water gets very cold.", "it turns to ice if water gets cold.", "it becomes ice if water gets cold.", "it freezes if water gets cold.", "it will turn into ice if water gets cold.", "it turns into ice if water is cold."]]}
- reader 1: another correct answer, not accepted: ['If water is in the cold, it turns into ice.', 'If water freezes, it turns into ice.', 'If water is cold, it becomes ice.', 'If water is cold enough, it turns into ice.', 'If water is left in the cold, it turns into ice.']
- reader 1: instruction: 'In the cold' is hard to convert; learner must invent the clause (gets cold / is cold). Ambiguous target; 'If water freezes, it turns into ice' is tautological.
- reader 2: another correct answer, not accepted: ['If water is in the cold, it turns into ice.', 'If water is very cold, it turns into ice.', 'If water is left in the cold, it turns into ice.']
- reader 2: instruction: 'In the cold' has no direct if-clause equivalent; learner must invent (gets cold / is cold / is left in the cold); unclear what is expected.
- reader 2: sense: 'Water turns into ice' when merely cold is physically wrong (needs freezing temperature); 'If water gets cold' is scientifically sloppy.

## mistake1207c-004 · A2.2 · text · a2-big-1.csv:248

Task: Say the same with *if*: Help me and I'll help you.
Key: {"kind": "text", "accepted": [["If you help me, I'll help you.", "I'll help you if you help me.", "If you help me, I help you.", "I help you if you help me.", "If you will help me, I'll help you.", "I'll help you if you will help me."]]}
- reader 1: instruction: No start given, so fine; 'Help me and I'll help you' is already near-identical content, but conversion is the point.
- reader 2: another correct answer, not accepted: ["If you help me, then I'll help you."]
- reader 2: instruction: No start given, so two clause orders are possible. Imperative + and is already almost the if-sentence: only add 'If you' and a comma, so near copying.
- reader 2: sense: Natural.

## mistake1207c-005 · A2.2 · text · a2-big-1.csv:249

Task: Say the same with *if*: Don't be late, or we'll start without you.
Key: {"kind": "text", "accepted": [["If you're late, we'll start without you.", "We'll start without you if you're late.", "If you're not on time, we'll start without you.", "We'll start without you if you're not on time.", "If you aren't on time, we'll start without you.", "We'll start without you if you aren't on time.", "If you don't come on time, we'll start without you.", "We'll start without you if you don't come on time.", "If you're late, we start without you.", "We start without you if you're late.", "If you're late, we're going to start without you.", "We're going to start without you if you're late.", "we'll start without you if you're late.", "we'll start without you if you're not on time.", "we'll start without you if you aren't on time.", "we'll start without you if you don't come on time.", "we start without you if you're late.", "we're going to start without you if you're late."]]}
- reader 1: answer not accepted: If you aren't late, we won't start without you.
- reader 1: another correct answer, not accepted: ['If you are not late, we will not start without you.', "If you're not late, we won't start without you.", "If you're not late, we will not start without you.", "If you are not late, we won't start without you.", "If you aren't late, we will not start without you.", "If you don't arrive late, we won't start without you.", "If you're on time, we'll start with you.", 'If you are on time, we will not start without you.']
- reader 1: instruction: Must negate the clause; 'if you're not late' vs 'unless you are late' not allowed by instruction. Learners may wrongly write 'If you be late'.
- reader 1: level: Negative conditional with 'or' to 'if not' at A2.2 is a bit demanding but acceptable.
- reader 2: instruction: No start given, so order and wording vary ('late' vs 'not on time'). 'Don't be late' to 'If you're late' needs a change of polarity thinking, otherwise fine.
- reader 2: sense: Natural.
- the readers disagree

## mistake1207c-006 · A2.2 · text · a2-big-1.csv:262

Task: Say the same with *if*: Wear a coat, or you'll get cold.
Key: {"kind": "text", "accepted": [["If you don't wear a coat, you'll get cold.", "You'll get cold if you don't wear a coat.", "If you don't wear a coat, you'll be cold.", "You'll be cold if you don't wear a coat.", "If you don't wear a coat, you'll feel cold.", "You'll feel cold if you don't wear a coat.", "If you don't put on a coat, you'll get cold.", "You'll get cold if you don't put on a coat.", "If you don't put a coat on, you'll get cold.", "You'll get cold if you don't put a coat on.", "If you don't wear a coat, you'll catch a cold.", "You'll catch a cold if you don't wear a coat.", "If you don't wear a coat, you get cold.", "You get cold if you don't wear a coat.", "you'll get cold if you don't wear a coat.", "you'll be cold if you don't wear a coat.", "you'll feel cold if you don't wear a coat.", "you'll get cold if you don't put on a coat.", "you'll get cold if you don't put a coat on.", "you'll catch a cold if you don't wear a coat.", "you get cold if you don't wear a coat."]]}
- reader 1: another correct answer, not accepted: ["If you wear a coat, you won't get cold.", 'If you wear a coat, you will not get cold.', "If you wear a coat, you won't be cold."]
- reader 1: instruction: 'If you wear a coat, you won't get cold' is a different but logically equivalent positive form; accepted by instruction 'say the same'.
- reader 2: another correct answer, not accepted: ["Unless you wear a coat, you'll get cold."]
- reader 2: instruction: No start given: clause order and 'get/be/feel cold' vary; 'Unless' also valid but not 'if'.
- reader 2: sense: 'You'll get cold' is slightly odd (more natural: you'll be/feel cold, or catch a cold).

## mistake1207c-007 · A2.2 · mcq · b1-new-4.csv:197

Task: Which sentence is NOT correct?
options: I was really tired after the trip. | The film was very exciting. | Are you interested in art? | I was boring with the long lesson.
Key: {"kind": "mcq", "correct": "I was boring with the long lesson.", "wrong": ["I was really tired after the trip.", "The film was very exciting.", "Are you interested in art?"]}
- reader 1: instruction: 'NOT correct' is fine.
- reader 1: sense: Believable -ed/-ing mistake, though 'boring with' is odd; a learner would more likely write 'I was boring in the lesson'. Acceptable.
- reader 2: sense: Believable A2 error (boring/bored), but the extra 'with' makes it odd; learners typically write 'I was boring in the lesson'. Fine overall.

## mistake1207c-008 · A2.2 · text · conjunctions-1.csv:48

Task: Say the same with *although*: He was ill, but he went to work.
Key: {"kind": "text", "accepted": [["Although he was ill, he went to work.", "He went to work although he was ill.", "Although he felt ill, he went to work.", "He went to work although he felt ill.", "Although he was sick, he went to work.", "He went to work although he was sick.", "Though he was ill, he went to work.", "He went to work though he was ill.", "Even though he was ill, he went to work.", "He went to work even though he was ill.", "Although he was ill, he still went to work.", "He still went to work although he was ill.", "he went to work although he was ill.", "he went to work although he felt ill.", "he went to work although he was sick.", "he still went to work although he was ill."]]}
- reader 1: instruction: No start given, so both word orders are valid; a checker must accept both. 'although' with a comma-free end clause also fine.
- reader 2: instruction: No start given, so both clause orders are possible. Changing but to although is mere substitution, little thinking.
- reader 2: level: 'although' is more B1 than A2.2.

