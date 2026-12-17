# Blind check th1217: flags for the judge

5 tasks, 2 readers.

## th1217-001 · B1.1 · mcq · built-in

Task: Your home is in Liepāja, but this month you have a short job in Riga. Which sentence fits?
options: I stay in Riga this month. | I usually stay in Riga. | I've stayed in Riga for years. | I'm staying in Riga this month.
Key: {"kind": "mcq", "correct": "I'm staying in Riga this month.", "wrong": ["I stay in Riga this month.", "I usually stay in Riga.", "I've stayed in Riga for years."]}
- reader 2: a wrong option that fits: I stay in Riga this month. (marginal)
- reader 2: sense: Option 'I stay in Riga this month.' is arguably acceptable, so the distractor is not clearly wrong.

## th1217-002 · B1.1 · text · b1-tenses-1.csv:129

Task: Write it about last night. Start with *Last night I*, and use *when*: I'm cooking dinner. Suddenly the smoke alarm goes off.
Key: {"kind": "text", "accepted": [["Last night I was cooking dinner when the smoke alarm went off.", "Last night I was cooking dinner when suddenly the smoke alarm went off.", "Last night I was cooking dinner when the smoke alarm suddenly went off.", "Last night I was cooking dinner when the smoke alarm went off suddenly.", "Last night when I was cooking dinner, the smoke alarm went off.", "Last night when I was cooking dinner, the smoke alarm suddenly went off.", "Last night when I was cooking dinner, suddenly the smoke alarm went off.", "When the smoke alarm went off, last night I was cooking dinner.", "When suddenly the smoke alarm went off, last night I was cooking dinner.", "When the smoke alarm suddenly went off, last night I was cooking dinner.", "When the smoke alarm went off suddenly, last night I was cooking dinner."]]}
- reader 1: another correct answer, not accepted: ['Last night I was cooking dinner when suddenly the smoke alarm went off. | Last night I was cooking dinner when the smoke alarm suddenly went off.']
- reader 1: instruction: Names the word 'when' and the start, so the frame is largely given away; the present-tense prompt plus 'about last night' is slightly awkward.
- reader 2: another correct answer, not accepted: ['Last night I was cooking dinner when suddenly the smoke alarm went off. | Last night I was cooking dinner when the smoke alarm suddenly went off.']
- reader 2: instruction: Slightly awkward: 'use when' plus present-tense source is fine, but 'Write it about last night' is unclear; 'Suddenly' sentence order is not fixed.

## th1217-003 · A2.1 · text · comparison-1.csv:13

Task: Write one sentence with than: Tom is twelve. Ben is ten.
Key: {"kind": "text", "accepted": [["Tom is older than Ben.", "Tom is two years older than Ben.", "Tom is older than Ben is.", "Ben is younger than Tom.", "Ben is two years younger than Tom.", "Ben is younger than Tom is.", "Tom's older than Ben.", "Tom's two years older than Ben."]]}
- reader 1: another correct answer, not accepted: ['Ben is younger than Tom. | Tom is two years older than Ben. | Ben is two years younger than Tom.']
- reader 1: instruction: Open-ended: several comparatives are possible, so a single key would be too narrow.
- reader 2: another correct answer, not accepted: ['Ben is younger than Tom. | Tom is two years older than Ben. | Ben is two years younger than Tom. | Tom is not as young as Ben (no, uses than: Tom is older than Ben)']
- reader 2: instruction: Too open: no adjective or direction is given, so several correct sentences are possible (older/younger, with or without 'two years').

