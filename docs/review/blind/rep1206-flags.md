# Blind check rep1206: flags for the judge

3 tasks, 2 readers.

## rep1206-001 · A2.2 · mcq · built-in

Task: You came to Riga for one month only. Choose the best sentence about your flat.
options: I live in a small flat this month. | I'm live in a small flat this month. | I living in a small flat this month. | I'm living in a small flat this month.
Key: {"kind": "mcq", "correct": "I'm living in a small flat this month.", "wrong": ["I live in a small flat this month.", "I'm live in a small flat this month.", "I living in a small flat this month."]}
- reader 2: a wrong option that fits: 'I live in a small flat this month.' is grammatical, so some learners and teachers would accept it. With 'this month' and a one-month stay, the continuous form is clearly the better answer, and 'best' in the instruction covers this.

## rep1206-002 · B2.2 · order · built-in

Task: Put the words in order.
word_cards: the | you | called | had | known | have | delay | would | I | I | about
Key: {"kind": "order", "sentence": "had I known about the delay I would have called you", "also": ["I would have called you had I known about the delay"]}
- reader 1: instruction: Two orders work: the inverted 'had I known' clause can come first or second. Both must be accepted, or the task needs a capital letter or a comma card to fix the order.
- reader 2: instruction: There are no comma or punctuation cards, so the learner cannot show whether the clauses are separated. The fronted and end-placed inverted conditional both use every card, so the key must accept both orders.

## rep1206-003 · B1.2 · match · b1-new-1.csv:39

Task: Match each sentence with what follows from it.
left: I used to drink coffee. | I'm used to drinking coffee late. | I'm getting used to drinking coffee black. | I didn't use to drink coffee.
right: It doesn't keep me awake. | I stopped years ago. | Each cup tastes a little better. | Now I have three cups a day.
Key: {"kind": "match", "pairs": [["I used to drink coffee.", "I stopped years ago."], ["I'm used to drinking coffee late.", "It doesn't keep me awake."], ["I'm getting used to drinking coffee black.", "Each cup tastes a little better."], ["I didn't use to drink coffee.", "Now I have three cups a day."]]}
- reader 1: answer not accepted: I used to drink coffee. = I stopped years ago. ; I'm used to drinking coffee late. = It doesn't keep me awake. ; I'm getting used to drinking coffee black. = Each cup tastes a little better. ; I didn't use to drink coffee. = Now I have three cups a day.
- reader 2: answer not accepted: I used to drink coffee. = I stopped years ago. ; I'm used to drinking coffee late. = It doesn't keep me awake. ; I'm getting used to drinking coffee black. = Each cup tastes a little better. ; I didn't use to drink coffee. = Now I have three cups a day.

