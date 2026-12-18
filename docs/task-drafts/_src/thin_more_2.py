"""Batch 2 of "a popular topic needs more than 8 sentences" (teacher, 18 December): B2.1 conditionals, reported speech, indirect
questions, contrast and purpose, and narrative tenses B2.2. Live bank before (tasks that count as evidence, ~/efanalysis/an8.php):
cond_third 4, ind_polite 5, rep_statements 6, cond_second 8, cond_mixed 9, rep_questions 9, narrative_b2 B2.2 11, conj_clauses 12.
    cd docs/task-drafts/_src && python3 thin_more_2.py      # writes docs/task-drafts/thin-more-2.csv
    python3 docs/task-drafts/_src/assign_points.py thin_more_2 thin-more-2.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

L = "B2.1"
# ───────────── Third conditional ─────────────
T = "Third conditional (if + had done, would have done)"
C3 = ("Imagining a different past: *if* + *had* + 3rd form, then *would have* + 3rd form.",
      "Iedomājamies citādu pagātni: *if* + *had* + 3. forma, tad *would have* + 3. forma.")
mc(T, L, 3, "Choose the correct option: The shop was closed, so we didn't buy a present. If it had been open, we ___ one.",
   "would have bought", ["would buy", "had bought"], *C3)
mc(T, L, 3, "Choose the correct option: I didn't know you were in hospital. If I ___, I would have visited you.",
   "had known", ["would have known", "knew"], *C3)
mc(T, L, 3, "Which sentence is NOT correct?", "If she would have taken a taxi, she wouldn't have been late.",
   ["If the bus had come on time, she wouldn't have been late.", "If she had left earlier, she wouldn't have been late.", "If she had checked the time, she wouldn't have been late."], *C3)
gp(T, L, 4, "We didn't take an umbrella, so we got wet. If we ___ (take) one, we ___ (not / get) wet.",
   "had taken | 'd taken / wouldn't have got | would not have got | wouldn't have gotten | would not have gotten | might not have got | might not have gotten", *C3)
gp(T, L, 4, "Tom failed the test last week. He ___ (not / fail) if he ___ (read) the questions more carefully.",
   "wouldn't have failed | would not have failed | might not have failed / had read | 'd read", *C3)
tx(T, L, 4, "Write one sentence with if: The alarm didn't ring, so I overslept.",
   "If the alarm had rung, I wouldn't have overslept. | If the alarm had rung, I would not have overslept. | I wouldn't have overslept if the alarm had rung. | I would not have overslept if the alarm had rung. | If the alarm had gone off, I wouldn't have overslept. | I wouldn't have overslept if the alarm had gone off. | If the alarm had rung, I might not have overslept. | I might not have overslept if the alarm had rung.", *C3)
P("c3")
C3M = ("*could have* = it was possible; *might have* = maybe. Both after *if* + *had* + 3rd form.",
       "*could have* = tas bija iespējams; *might have* = varbūt. Abi pēc *if* + *had* + 3. forma.")
mc(T, L, 3, "Choose the correct option: If you had asked me, I ___ you. I had a free afternoon.",
   "could have helped", ["could helped", "could have help"], *C3M)
gp(T, L, 4, "If the weather had been better, we ___ (might / go) to the beach.", "might have gone", *C3M)
P("c3_modal")

# ───────────── Second conditional ─────────────
T = "Second conditional (if + past, would)"
C2 = ("Imagining now (not real): *if* + past form, then *would* + verb. Never *would* after *if*.",
      "Iedomājamies tagad (nav reāli): *if* + pagātnes forma, tad *would* + darbības vārds. Nekad *would* pēc *if*.")
mc(T, L, 3, "Choose the correct option: I don't speak Spanish. If I ___ Spanish, I would apply for the job in Madrid.",
   "spoke", ["would speak", "speak"], *C2)
mc(T, L, 3, "Which sentence is NOT correct?", "If I would live closer, I would walk to work.",
   ["If I had more time, I would cook every day.", "If I had a bike, I would cycle to work.", "If I worked from home, I wouldn't need a car."], *C2)
gp(T, L, 3, "Our flat is very small. If we ___ (have) a bigger flat, we ___ (invite) more friends.",
   "had / would invite | 'd invite | could invite | might invite", *C2)
gp(T, L, 3, "I sleep badly, so I drink a lot of coffee. I ___ (not / drink) so much coffee if I ___ (sleep) better.",
   "wouldn't drink | would not drink | might not drink / slept", *C2)
tx(T, L, 4, "Write one sentence with if: My phone is old, so I can't use the new app.",
   "If my phone wasn't so old, I could use the new app. | If my phone weren't so old, I could use the new app. | If my phone wasn't old, I could use the new app. | If my phone weren't old, I could use the new app. | If I had a new phone, I could use the new app. | If my phone were newer, I could use the new app. | If my phone was newer, I could use the new app. | I could use the new app if my phone wasn't so old. | I could use the new app if my phone weren't so old. | I could use the new app if I had a new phone. | I could use the new app if my phone were newer. | I could use the new app if my phone was newer. | If my phone was newer, I would be able to use the new app. | If my phone were newer, I would be able to use the new app. | If I had a newer phone, I could use the new app. | I could use the new app if I had a newer phone. | If my phone wasn't so old, I would be able to use the new app. | If my phone weren't so old, I would be able to use the new app. | If I had a newer phone, I would be able to use the new app.",
   "Not true now (the phone is old): *if* + past form, then *could* or *would* + verb.",
   "Tagad tā nav (telefons ir vecs): *if* + pagātnes forma, tad *could* vai *would* + darbības vārds.")
P("c2")
WERE = ("Advice: *If I were you, I'd…* (*were* also after *I* and *he / she*).", "Padoms: *If I were you, I'd…* (*were* arī pēc *I* un *he / she*).")
mc(T, L, 3, "Choose the correct option: Your friend has a bad toothache. You say: If I ___ you, I'd see a dentist today.",
   "were", ["am", "would be"], *WERE)
od(T, L, 3, "Put the words in order.", "if I were you I wouldn't sign the contract", *WERE,
   also=["I wouldn't sign the contract if I were you"])
P("c2_were")

# ───────────── Mixed conditionals ─────────────
T = "Mixed conditionals"
MIX = ("A different past with a result now: *if* + *had* + 3rd form, then *would* + verb (+ *now*).",
       "Citāda pagātne ar sekām tagad: *if* + *had* + 3. forma, tad *would* + darbības vārds (+ *now*).")
mc(T, L, 4, "Choose the correct option: I missed the last train, so I'm still at the station. If I had caught it, I ___ at home now.",
   "would be", ["would have been", "had been"], *MIX)
mc(T, L, 4, "Choose the correct option: She didn't go to university, so she isn't a nurse now. If she ___ to university, she would be a nurse.",
   "had gone", ["would go", "went"], *MIX)
mc(T, L, 4, "Which sentence is NOT correct?", "If I would have saved money, I would have a car now.",
   ["If I had passed my driving test, I would drive to work now.", "If I had learned to drive, I would have a car now.", "If I had found a job, I would have a car now."], *MIX)
gp(T, L, 4, "I lost my glasses yesterday. If I ___ (not / lose) them, I ___ (can) read this menu now.",
   "hadn't lost | had not lost / could | would be able to | 'd be able to", *MIX)
gp(T, L, 4, "We went to bed very late, and now we are tired. We ___ (not / be) so tired now if we ___ (go) to bed earlier.",
   "wouldn't be | would not be / had gone | 'd gone", *MIX)
tx(T, L, 4, "Write one sentence with if: I ate too much at lunch, so I feel sick now.",
   "If I hadn't eaten so much at lunch, I wouldn't feel sick now. | If I had not eaten so much at lunch, I would not feel sick now. | If I hadn't eaten too much at lunch, I wouldn't feel sick now. | I wouldn't feel sick now if I hadn't eaten so much at lunch. | I wouldn't feel sick now if I hadn't eaten too much at lunch. | If I hadn't eaten so much at lunch, I wouldn't feel sick. | If I hadn't eaten too much at lunch, I wouldn't feel sick. | If I hadn't eaten so much at lunch, I wouldn't be feeling sick now. | If I hadn't eaten too much at lunch, I wouldn't be feeling sick now. | If I hadn't eaten so much at lunch, I wouldn't be sick now. | If I hadn't eaten too much at lunch, I wouldn't be sick now. | I wouldn't be feeling sick now if I hadn't eaten so much at lunch. | I wouldn't be feeling sick now if I hadn't eaten too much at lunch.", *MIX)
od(T, L, 3, "Put the words in order.", "if we had booked a table we would be eating now", *MIX,
   also=["we would be eating now if we had booked a table", "if we had booked a table we would now be eating", "we would now be eating if we had booked a table"])
mc(T, L, 3, "'If I had taken the job in Oslo, I would live there now.' What does it mean?", "I didn't take the job, and I don't live in Oslo.",
   ["I took the job, and now I live in Oslo.", "I may still take the job and move to Oslo."],
   "*had taken … would live now*: the past did not happen (no job), so the present is different too (not in Oslo).",
   "*had taken … would live now*: pagātnē tā nenotika (darba nav), tāpēc arī tagad ir citādi (nav Oslo).")
P("c_mixed")

# ───────────── Reported statements ─────────────
T = "Reported statements (tense changes)"
BACK = ("Reporting later what someone said: the verb moves one step back (*is → was*, *will → would*, *can → could*, *have done → had done*).",
        "Vēlāk atstāstot teikto: darbības vārds pāriet vienu soli pagātnē (*is → was*, *will → would*, *can → could*, *have done → had done*).")
mc(T, L, 3, "'I can't come to the meeting.' Which sentence reports it?", "Anna said she couldn't come to the meeting.",
   ["Anna said she can't came to the meeting.", "Anna said me she couldn't come to the meeting."], *BACK)
mc(T, L, 3, "'We're moving to Tallinn.' Which sentence reports it?", "They told us they were moving to Tallinn.",
   ["They told us they are moved to Tallinn.", "They said us they were moving to Tallinn."], *BACK)
gp(T, L, 3, "'I'll call you later.' → Mark promised he ___ (call) me later.", "would call | 'd call | was going to call", *BACK)
gp(T, L, 4, "'I've lost my passport.' → Eva told the police she ___ (lose) her passport.", "had lost | 'd lost", *BACK)
gp(T, L, 4, "'The train is delayed.' → The announcer said the train ___ (be) delayed.", "was | is",
   "*was* (one step back); *is* is also fine if the train is still delayed now.",
   "*was* (viens solis atpakaļ); *is* arī der, ja vilciens joprojām kavējas.")
tx(T, L, 4, "Report it. Start with *My neighbour said*: 'I don't like loud music.'",
   "My neighbour said she didn't like loud music. | My neighbour said he didn't like loud music. | My neighbour said that she didn't like loud music. | My neighbour said that he didn't like loud music. | My neighbour said she doesn't like loud music. | My neighbour said he doesn't like loud music. | My neighbour said that she doesn't like loud music. | My neighbour said that he doesn't like loud music. | My neighbour said she did not like loud music. | My neighbour said he did not like loud music. | My neighbour said that she did not like loud music. | My neighbour said that he did not like loud music.", *BACK)
P("rep_backshift")
ST = ("*say* + what was said (*She said that…*); *tell* + a person (*She told me that…*).",
      "*say* + teiktais (*She said that…*); *tell* + persona (*She told me that…*).")
mc(T, L, 3, "Which sentence is NOT correct?", "The manager said us that the office would close early.",
   ["The manager said that the meeting was cancelled.", "The manager told me that I could leave at four.", "The manager told the team that sales were up."], *ST)
gp(T, L, 3, "Complete with *said* or *told*: Lisa ___ me that she was tired.", "told", *ST)
P("rep_say_tell")

# ───────────── Reported questions and requests ─────────────
T = "Reported questions and requests"
RQ = ("A reported question has the order of a statement: *asked where I lived* (not *where did I live*). Yes/no questions: *if* or *whether*.",
      "Atstāstītam jautājumam ir apgalvojuma vārdu secība: *asked where I lived* (nevis *where did I live*). Jā/nē jautājumi: *if* vai *whether*.")
mc(T, L, 3, "'Where do you work?' Which sentence reports it?", "He asked me where I worked.",
   ["He asked me where did I work.", "He asked me where do I work."], *RQ)
mc(T, L, 3, "'Are you hungry?' Which sentence reports it?", "My mum asked if I was hungry.",
   ["My mum asked was I hungry.", "My mum asked that I was hungry."], *RQ)
tx(T, L, 4, "Report the question. Start with *The doctor asked me*: 'How long have you had this pain?'",
   "The doctor asked me how long I had had this pain. | The doctor asked me how long I'd had this pain. | The doctor asked me how long I had had the pain. | The doctor asked me how long I'd had the pain. | The doctor asked me how long I had had that pain. | The doctor asked me how long I'd had that pain.", *RQ)
gp(T, L, 3, "Report it: 'Did you enjoy the film?' → Kate asked me ___ I had enjoyed the film.", "if | whether", *RQ)
od(T, L, 3, "Put the words in order.", "the officer asked me where I was going", *RQ)
P("rep_q_wh")
ORD = ("Orders and requests: *told / asked* + person + *(not) to* + verb.", "Pavēles un lūgumi: *told / asked* + persona + *(not) to* + darbības vārds.")
mc(T, L, 3, "'Please don't park here.' Which sentence reports it?", "The guard asked us not to park there.",
   ["The guard asked us to not parking there.", "The guard asked us don't park there."], *ORD)
gp(T, L, 3, "Report it: 'Turn off your phones, please.' → The teacher asked us ___ off our phones.", "to turn | to switch", *ORD)
tx(T, L, 4, "Report the order. Start with *The coach told the players*: 'Don't stop running!'",
   "The coach told the players not to stop running. | The coach told the players to not stop running. | The coach told the players not to stop. | The coach told the players never to stop running.", *ORD)
P("rep_orders")

# ───────────── Indirect questions ─────────────
T = "Indirect questions (Could you tell me where...)"
IQ = ("After *Could you tell me / Do you know / I wonder*: statement order and no *do / does / did*: *where the station is*.",
      "Pēc *Could you tell me / Do you know / I wonder*: apgalvojuma secība un bez *do / does / did*: *where the station is*.")
mc(T, L, 3, "Choose the correct option: Excuse me, could you tell me where ___?", "the lift is", ["is the lift", "does the lift is"], *IQ)
mc(T, L, 3, "Which sentence is NOT correct?", "Do you know when does the bank open?",
   ["Do you know how far the bank is?", "Do you know where the bank is?", "Do you know if the bank is open today?"], *IQ)
mc(T, L, 3, "Choose the correct option: I wonder ___ to the party.", "if Tom is coming", ["is Tom coming", "does Tom come"], *IQ)
gp(T, L, 3, "Could you tell me how much this jacket ___ (cost)?", "costs", *IQ)
gp(T, L, 3, "Do you know what time the last bus ___ (leave)?", "leaves | will leave | is leaving", *IQ)
tx(T, L, 4, "Ask politely. Start with *Could you tell me*: Where did you buy that lamp?",
   "Could you tell me where you bought that lamp? | Could you please tell me where you bought that lamp? | Could you tell me where you bought that lamp, please?", *IQ)
tx(T, L, 4, "Ask politely. Start with *Do you know*: Is the museum open on Mondays?",
   "Do you know if the museum is open on Mondays? | Do you know whether the museum is open on Mondays? | Do you know if the museum's open on Mondays? | Do you happen to know if the museum is open on Mondays?",
   "A yes/no question inside another question: *if* or *whether* + statement order: *if the museum is open*.",
   "Jā/nē jautājums cita jautājuma iekšā: *if* vai *whether* + apgalvojuma secība: *if the museum is open*.")
od(T, L, 3, "Make a question: put the words in order.", "do you know where the nearest pharmacy is", *IQ)
P("iq_wh")

# ───────────── Contrast, purpose and reason ─────────────
T = "Contrast, purpose and reason (although, despite, so that)"
CON = ("*although* + a full sentence (*although it rained*); *despite / in spite of* + a noun or *-ing* (*despite the rain*).",
       "*although* + pilns teikums (*although it rained*); *despite / in spite of* + lietvārds vai *-ing* (*despite the rain*).")
mc(T, L, 3, "Choose the correct option: ___ the bad weather, the match went ahead.", "Despite", ["Although", "Despite of"], *CON)
mc(T, L, 3, "Choose the correct option: ___ he was tired, he kept working.", "Although", ["Despite", "In spite of"], *CON)
mc(T, L, 3, "Which sentence is NOT correct?", "Despite it was expensive, we bought the tickets.",
   ["Although the hotel was full, we found a room.", "Despite the price, we bought the tickets.", "In spite of the price, we bought the tickets."], *CON)
gp(T, L, 3, "Complete with one word: She passed the exam in ___ of being ill.", "spite",
   "*in spite of* + *-ing*: *in spite of being ill* (= although she was ill).", "*in spite of* + *-ing*: *in spite of being ill* (= although she was ill).")
tx(T, L, 4, "Join the sentences. Start with *Despite*: The hotel was cheap. It was very clean.",
   "Despite being cheap, the hotel was very clean. | Despite the fact that it was cheap, the hotel was very clean. | Despite the fact that the hotel was cheap, it was very clean. | Despite its low price, the hotel was very clean. | Despite being cheap, the hotel was clean. | Despite the hotel being cheap, it was very clean. | Despite the low price, the hotel was very clean.",
   "*Despite* + *-ing* or a noun: *Despite being cheap, the hotel was very clean.*", "*Despite* + *-ing* vai lietvārds: *Despite being cheap, the hotel was very clean.*")
P("contrast_b1")
PUR = ("Purpose: *so as (not) to / in order (not) to* + verb, or *so that* + a full sentence.",
       "Mērķis: *so as (not) to / in order (not) to* + darbības vārds vai *so that* + pilns teikums.")
mc(T, L, 3, "Choose the correct option: I wrote the date in my diary ___ forget it.", "so as not to", ["so as to not", "for not to"], *PUR)
gp(T, L, 3, "Complete with one word: We left early so ___ we could get good seats.", "that", *PUR)
gp(T, L, 3, "Complete with one word: He took notes in ___ to remember the details.", "order", *PUR)
P("purpose_b2")

# ───────────── Narrative tenses with past perfect continuous (B2.2) ─────────────
T = "Narrative tenses with past perfect continuous"
L = "B2.2"
PPC = ("An activity that went on up to a moment in the past (often with *for / since*): *had been* + *-ing*.",
       "Darbība, kas turpinājās līdz kādam brīdim pagātnē (bieži ar *for / since*): *had been* + *-ing*.")
VS = ("*had been* + *-ing*: how long an activity went on. *had* + 3rd form: done, finished, or how many. *was* + *-ing*: in progress at that moment.",
      "*had been* + *-ing*: cik ilgi darbība turpinājās. *had* + 3. forma: izdarīts, pabeigts vai cik daudz. *was* + *-ing*: notika tajā brīdī.")
mc(T, L, 4, "Choose the correct option: By the time the plumber arrived, water ___ through the ceiling for two hours.",
   "had been coming", ["was coming", "has been coming"], *PPC)
mc(T, L, 4, "Choose the correct option: When we went out at noon, the streets were wet. It ___ since early morning.",
   "had been raining", ["was raining", "rained"], *PPC)
gp(T, L, 4, "We ___ (drive) for six hours when we finally saw the sea.", "had been driving | 'd been driving | had driven | 'd driven", *PPC)
gp(T, L, 4, "When Jack retired, he ___ (teach) at the same school since 1990.", "had been teaching | 'd been teaching | had taught | 'd taught", *PPC)
gp(T, L, 4, "I was exhausted because I ___ (not / sleep) well for weeks.", "hadn't been sleeping | had not been sleeping | hadn't slept | had not slept", *PPC)
od(T, L, 4, "Put the words in order.", "they had been arguing for an hour when the police arrived", *PPC,
   also=["when the police arrived they had been arguing for an hour", "for an hour they had been arguing when the police arrived"])
P("pastpc")
mc(T, L, 4, "Choose the correct option: When I met Olga, she ___ three novels, and she was working on the fourth.",
   "had written", ["had been writing", "was writing"], *VS)
tx(T, L, 4, "Correct the mistake: When the guests arrived, we had been cooking the whole dinner and it was ready.",
   "When the guests arrived, we had cooked the whole dinner and it was ready. | When the guests arrived, we'd cooked the whole dinner and it was ready. | When the guests arrived, we had finished cooking the whole dinner and it was ready. | When the guests arrived, we had finished cooking and the dinner was ready.",
   "*the whole dinner … it was ready*: finished, so *had cooked*, not *had been cooking*.",
   "*the whole dinner … it was ready*: pabeigts, tātad *had cooked*, nevis *had been cooking*.")
P("pastpc_vs")

save("thin-more-2.csv")
