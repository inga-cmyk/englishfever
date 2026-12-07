# Blind check mistake1207d: flags for the judge

6 tasks, 2 readers.

## mistake1207d-001 · A2.2 · gap · a2-big-1.csv:213

Task: If you ___ red and blue, you ___ purple. (mix / get)
Key: {"kind": "gap", "accepted": [["mix"], ["get", "will get"]]}
- reader 1: instruction: No clue whether to use present+present (fact) or present+will (first conditional); both are correct, so the task does not fix one answer.
- reader 2: instruction: Instruction does not say zero (general truth) or first conditional (future), so both tenses are correct; the verb in brackets does not fix the tense. Mixing colours is a general truth, so present/present is the intended one, but will get is also correct English.

## mistake1207d-002 · A2.2 · gap · a2-big-1.csv:214

Task: If plants ___ water, they ___. (not get / die)
Key: {"kind": "gap", "accepted": [["don't get", "do not get"], ["die", "will die"]]}
- reader 1: instruction: Does not fix present+present vs present+will; 'not get' as a given word also leaves contraction vs full form open.
- reader 2: instruction: Instruction does not say zero (general truth) or first conditional (future), so both tenses are correct; the verb in brackets does not fix the tense. Also don't/do not both accepted; learner may type 'not get' with the negative form unclear.

## mistake1207d-003 · A2.2 · gap · a2-big-1.csv:215

Task: If water ___ very cold, it ___ into ice. (get / turn)
Key: {"kind": "gap", "accepted": [["gets"], ["turns", "will turn"]]}
- reader 1: instruction: Does not fix present+present vs present+will; the base forms 'get / turn' do not show that -s is needed (fine for A2.2, but an unmarked trap).
- reader 2: instruction: Instruction does not say zero (general truth) or first conditional (future), so both tenses are correct; the verb in brackets does not fix the tense.

## mistake1207d-004 · A2.2 · text · a2-big-1.csv:248

Task: Say the same with *if*: Help me and I'll help you.
Key: {"kind": "text", "accepted": [["If you help me, I'll help you.", "I'll help you if you help me.", "If you help me, I help you.", "I help you if you help me.", "If you will help me, I'll help you.", "I'll help you if you will help me.", "If you help me, then I'll help you.", "then I'll help you if you help me."]]}
- reader 1: level: Fine for A2.2, but easy: almost only a swap of order.
- reader 2: instruction: Fine, but the original is already nearly in if-form, so little is needed beyond rearranging; order of the two clauses is free, make sure both are accepted.

## mistake1207d-005 · A2.2 · text · a2-big-1.csv:249

Task: Say the same with *if*: Don't be late, or we'll start without you.
Key: {"kind": "text", "accepted": [["If you're late, we'll start without you.", "We'll start without you if you're late.", "If you're not on time, we'll start without you.", "We'll start without you if you're not on time.", "If you aren't on time, we'll start without you.", "We'll start without you if you aren't on time.", "If you don't come on time, we'll start without you.", "We'll start without you if you don't come on time.", "If you're late, we start without you.", "We start without you if you're late.", "If you're late, we're going to start without you.", "We're going to start without you if you're late.", "If you aren't late, we won't start without you.", "If you're not late, we won't start without you.", "We won't start without you if you aren't late.", "we'll start without you if you're late.", "we'll start without you if you're not on time.", "we'll start without you if you aren't on time.", "we'll start without you if you don't come on time.", "we start without you if you're late.", "we're going to start without you if you're late.", "we won't start without you if you aren't late.", "we won't start without you if you're not late."]]}
- reader 1: instruction: 'or' -> 'if' needs a negative idea; 'Say the same' is vague (many wordings fit, e.g. 'if you aren't on time', 'if you don't come on time').
- reader 1: level: Turning imperative + 'or' into an if-sentence is closer to B1 than A2.2.
- reader 2: instruction: Learner must turn the negative imperative into a positive if-clause (Don't be late -> If you are late); fine but accept all contractions and clause orders.

## mistake1207d-006 · A2.2 · text · a2-big-1.csv:262

Task: Say the same with *if*: Wear a coat, or you'll get cold.
Key: {"kind": "text", "accepted": [["If you don't wear a coat, you'll get cold.", "You'll get cold if you don't wear a coat.", "If you don't wear a coat, you'll be cold.", "You'll be cold if you don't wear a coat.", "If you don't wear a coat, you'll feel cold.", "You'll feel cold if you don't wear a coat.", "If you don't put on a coat, you'll get cold.", "You'll get cold if you don't put on a coat.", "If you don't put a coat on, you'll get cold.", "You'll get cold if you don't put a coat on.", "If you don't wear a coat, you'll catch a cold.", "You'll catch a cold if you don't wear a coat.", "If you don't wear a coat, you get cold.", "You get cold if you don't wear a coat.", "If you wear a coat, you won't get cold.", "If you wear a coat, you won't be cold.", "You won't get cold if you wear a coat.", "you'll get cold if you don't wear a coat.", "you'll be cold if you don't wear a coat.", "you'll feel cold if you don't wear a coat.", "you'll get cold if you don't put on a coat.", "you'll get cold if you don't put a coat on.", "you'll catch a cold if you don't wear a coat.", "you get cold if you don't wear a coat.", "you won't get cold if you wear a coat.", "you won't be cold if you wear a coat."]]}
- reader 1: instruction: Many correct wordings ('get cold' / 'be cold' / 'catch a cold' is different); 'Say the same' is vague.
- reader 1: level: Imperative + 'or' to negative if-clause is above A2.2 for many learners.
- reader 2: instruction: Must be negative in the if-clause; 'get cold' vs 'be cold'/'catch a cold' are possible variants.

