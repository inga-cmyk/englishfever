"""Batch 3b of "a popular topic needs more than 8 sentences" (teacher, 18 December). Live bank before (evidence tasks,
~/efanalysis/an8.php): narrative B1.1 13 / B1.2 9, articles B1.1 11 / B1.2 10, comparison B1.2 10, conj_linkers B1.1 10,
cond_third B2.2 9, rep_questions B2.2 8, conj_b2 B2.2 11, unreal_time B2.2 15.
    cd docs/task-drafts/_src && python3 thin_more_4.py      # writes docs/task-drafts/thin-more-4.csv
    python3 docs/task-drafts/_src/assign_points.py thin_more_4 thin-more-4.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

# ───────────── Narrative tenses (B1.1) ─────────────
T = "Narrative tenses: past simple, past continuous, past perfect"
L = "B1.1"
BEFORE = ("Something that happened BEFORE another past moment: *had* + 3rd form (*had left, had eaten*).",
          "Kaut kas, kas notika PIRMS cita pagātnes brīža: *had* + 3. forma (*had left, had eaten*).")
mc(T, L, 3, "Choose the correct option: When we got to the station, the train ___. We had to wait an hour for the next one.",
   "had left", ["has left", "leaves"], *BEFORE)
mc(T, L, 3, "Choose the correct option: I wasn't hungry at dinner because I ___ a big lunch.", "had eaten", ["have eaten", "was eating"], *BEFORE)
gp(T, L, 3, "When I opened my bag, I saw that I ___ (forget) my keys.", "had forgotten | 'd forgotten", *BEFORE)
gp(T, L, 3, "Anna was nervous on the plane. She ___ (never / fly) before.", "had never flown | 'd never flown", *BEFORE)
gp(T, L, 3, "By the time the police arrived, the thief ___ (run) away.", "had run | 'd run | had already run | 'd already run", *BEFORE)
tx(T, L, 3, "Join the sentences with *because*: I couldn't pay. I had left my wallet at home.",
   "I couldn't pay because I had left my wallet at home. | I couldn't pay because I'd left my wallet at home. | Because I had left my wallet at home, I couldn't pay. | Because I'd left my wallet at home, I couldn't pay.", *BEFORE)
P("pastp_form")
mc(T, L, 3, "Which sentence is NOT correct?", "When I arrived at the party, most people have already gone home.",
   ["When I arrived at the cinema, the film had already started.", "When we got to the shop, it had already closed.", "When she called me, I had just finished work."], *BEFORE)
od(T, L, 3, "Put the words in order.", "when I got home my parents had already gone to bed", *BEFORE,
   also=["my parents had already gone to bed when I got home"])
P("pastp_by")

# ───────────── Narrative tenses (B1.2) ─────────────
L = "B1.2"
MIX = ("A story: the past simple for the main events; the past continuous for the background (what was going on); the past perfect for what happened before.",
       "Stāstā: Past Simple galvenajiem notikumiem; Past Continuous fonam (kas notika apkārt); Past Perfect tam, kas notika pirms tam.")
gp(T, L, 3, "It ___ (rain) when I ___ (leave) the house, so I ___ (go) back for my umbrella.", "was raining / left | was leaving / went", *MIX)
gp(T, L, 4, "When I ___ (arrive) at work, I ___ (realise) that I ___ (leave) my laptop on the bus.", "arrived / realised | realized / had left | 'd left", *MIX)
mc(T, L, 3, "Choose the correct option: The sun was shining and the birds ___ when I woke up.", "were singing", ["had sung", "have sung"],
   "*The sun was shining and the birds were singing*: the background of the story, so the past continuous.",
   "*The sun was shining and the birds were singing*: stāsta fons, tātad Past Continuous.")
mc(T, L, 4, "Choose the correct option: I knew the way because I ___ there many times before.", "had been", ["was", "have been"], *MIX)
tx(T, L, 4, "Correct the mistake: When we arrived at the hotel, we found that they gave our room to someone else.",
   "When we arrived at the hotel, we found that they had given our room to someone else. | When we arrived at the hotel, we found that they'd given our room to someone else. | When we arrived at the hotel, we found that our room had been given to someone else.", *MIX)
P("narr_mix")
mc(T, L, 3, "Choose the correct option: Mark wasn't at the meeting. He ___ home ten minutes before it started.", "had gone",
   ["has gone", "is going"], *BEFORE)
gp(T, L, 3, "We didn't need to buy bread. Dad ___ (already / buy) some.", "had already bought | 'd already bought | had bought already | 'd bought already", *BEFORE)
od(T, L, 3, "Put the words in order.", "she had just sat down when the phone rang", *BEFORE,
   also=["when the phone rang she had just sat down", "the phone rang when she had just sat down"])
P("pastp_by")

# ───────────── Articles (B1.1) ─────────────
T = "Articles: a, an, the"
L = "B1.1"
AT = ("*a / an*: one of many, the first time we say it. *the*: we know which one (we said it before, or there is only one).",
      "*a / an*: viens no daudziem, pirmo reizi minēts. *the*: zinām, kurš tieši (jau minēts vai ir tikai viens).")
gp(T, L, 3, "Complete with *a*, *an* or *the*: I bought ___ new lamp yesterday. ___ lamp is from Sweden.", "a / The", *AT)
gp(T, L, 3, "Complete with *a*, *an* or *the*: Can you close ___ door, please? It's cold.", "the", *AT)
gp(T, L, 3, "Complete with *a*, *an* or *the*: My brother is ___ engineer.", "an",
   "A job: *a / an*. Before a vowel sound: *an engineer*.", "Profesija: *a / an*. Pirms patskaņa skaņas: *an engineer*.")
mc(T, L, 3, "Choose the correct option: We had ___ amazing holiday in Greece.", "an", ["a", "the"],
   "*an* before a vowel sound: *an amazing holiday*.", "*an* pirms patskaņa skaņas: *an amazing holiday*.")
mc(T, L, 3, "Choose the correct option: Who is ___ oldest person in your family?", "the", ["a", "an"],
   "*the* + the most / *-est*: *the oldest person*.", "*the* + *the most / -est*: *the oldest person*.")
mc(T, L, 3, "Which sentence has a mistake?", "Sun was very hot yesterday.",
   ["The sky was very clear yesterday.", "The sea was very cold yesterday.", "The wind was very strong yesterday."],
   "There is only one sun, so *the sun*.", "Ir tikai viena saule, tātad *the sun*.")
tx(T, L, 3, "Correct the mistake: My father is a best cook in our family.", "My father is the best cook in our family.",
   "*the* + *best*: *the best cook*.", "*the* + *best*: *the best cook*.")
od(T, L, 3, "Put the words in order.", "I bought a lamp and a rug but the lamp was broken", *AT,
   also=["I bought a rug and a lamp but the lamp was broken"])
P("a_the")

# ───────────── Articles (B1.2) ─────────────
L = "B1.2"
AN = ("Exclamations: *What a / an* + noun. Before an adjective + noun: *such a / an*. *an* before a vowel sound.",
      "Izsaucienos: *What a / an* + lietvārds. Pirms īpašības vārda + lietvārda: *such a / an*. *an* pirms patskaņa skaņas.")
HALF = ("Fixed phrase: *half an hour* (not *a half hour*).", "Pastāvīgs izteiciens: *half an hour* (nevis *a half hour*).")
mc(T, L, 3, "Choose the correct option: What ___ strange idea!", "a", ["the", "—"], *AN)
mc(T, L, 3, "Choose the correct option: The meeting lasted half ___ hour.", "an", ["a", "the"], *HALF)
gp(T, L, 3, "Complete with *a*, *an* or *the*: It was such ___ interesting film that I watched it twice.", "an", *AN)
gp(T, L, 3, "Complete with *a*, *an* or *the*: What ___ lovely garden you have!", "a", *AN)
mc(T, L, 3, "Which sentence has a mistake?", "What an useful app!",
   ["What an interesting idea!", "What a great app!", "What an easy game!"],
   "*useful* starts with a *y* sound, so *a useful*.", "*useful* sākas ar *y* skaņu, tātad *a useful*.")
tx(T, L, 3, "Correct the mistake: We waited for a half an hour.", "We waited for half an hour. | We waited half an hour. | We waited for a half hour. | We waited a half hour.", *HALF)
od(T, L, 3, "Put the words in order.", "it was such a cold morning that we stayed inside", *AN)
mc(T, L, 3, "Choose the correct option: She's one of ___ funniest people I know.", "the", ["a", "—"],
   "*one of the* + *-est*: *one of the funniest people*.", "*one of the* + *-est*: *one of the funniest people*.")
P("a_an")

# ───────────── Comparison (B1.2) ─────────────
T = "Comparison: -er, more, the most, as ... as"
L = "B1.2"
DBL = ("*the* + comparative …, *the* + comparative: *The more you sleep, the better you feel.*",
       "*the* + pārākā pakāpe …, *the* + pārākā pakāpe: *The more you sleep, the better you feel.*")
AS = ("*as* + adjective + *as* = the same; *not as … as* = less; *twice as … as* = double.",
      "*as* + īpašības vārds + *as* = tāpat; *not as … as* = mazāk; *twice as … as* = divreiz.")
mc(T, L, 3, "Choose the correct option: The older I get, ___ I worry.", "the less", ["less", "the fewer"], *DBL)
gp(T, L, 3, "Complete the comparison: The ___ (early) you start, the sooner you finish.", "earlier",
   "*The earlier you start, the sooner you finish*: *the* + comparative, *the* + comparative.",
   "*The earlier you start, the sooner you finish*: *the* + pārākā pakāpe, *the* + pārākā pakāpe.")
mc(T, L, 3, "Choose the correct option: My new phone is ___ my old one.", "twice as fast as", ["twice faster as", "two times as fast than"], *AS)
gp(T, L, 3, "Complete the comparison with one word: Tallinn isn't as big ___ Riga.", "as", *AS)
mc(T, L, 3, "Choose the correct option: This is ___ book I have ever read.", "the most interesting", ["the more interesting", "most interesting"],
   "*the most* + adjective + *I have ever…*", "*the most* + īpašības vārds + *I have ever…*")
tx(T, L, 3, "Say the same with *not as … as*: My flat is smaller than yours.", "My flat isn't as big as yours. | My flat is not as big as yours. | My flat isn't as large as yours. | My flat is not as large as yours.", *AS)
mc(T, L, 3, "Which sentence is NOT correct?", "It's getting more and more cold.",
   ["The days are getting shorter and shorter.", "Our town is becoming busier and busier.", "Flats are becoming more and more expensive."],
   "Short adjectives: *-er and -er* (*shorter and shorter*, not *more and more cold*); long adjectives: *more and more expensive*.",
   "Īsi īpašības vārdi: *-er and -er* (*shorter and shorter*, nevis *more and more cold*); gari: *more and more expensive*.")
od(T, L, 3, "Put the words in order.", "the faster you drive the more fuel you use", *DBL)
P("cmp_double")

# ───────────── However, although, because of (B1.1) ─────────────
T = "However, although, because of"
L = "B1.1"
HB = ("*although* + a full sentence in one sentence; *However,* starts a new sentence; *because* + a full sentence; *because of* + a noun.",
      "*although* + pilns teikums tajā pašā teikumā; *However,* sāk jaunu teikumu; *because* + pilns teikums; *because of* + lietvārds.")
mc(T, L, 3, "Choose the correct option: The tickets were expensive. ___, we enjoyed the show.", "However", ["Although", "Because of"], *HB)
mc(T, L, 3, "Choose the correct option: ___ the bad reviews, the restaurant was full.", "Despite", ["Although", "However"],
   "A noun after it (*the bad reviews*): *Despite*, not *Although*.", "Pēc tā ir lietvārds (*the bad reviews*): *Despite*, nevis *Although*.")
gp(T, L, 3, "Complete with one word: The road was closed because ___ an accident.", "of", *HB)
gp(T, L, 3, "Complete with one word: ___ he is only sixteen, he speaks four languages.", "Although | Though | While", *HB)
tx(T, L, 3, "Join with *however*: The job is well paid. The hours are very long.",
   "The job is well paid. However, the hours are very long. | The job is well paid; however, the hours are very long. | The job is well paid. The hours, however, are very long.", *HB)
tx(T, L, 3, "Rewrite with *because of*: We stayed at home because it was very cold.",
   "We stayed at home because of the cold. | We stayed at home because of the cold weather. | Because of the cold, we stayed at home. | Because of the cold weather, we stayed at home. | We stayed at home because of the very cold weather. | Because of the very cold weather, we stayed at home.", *HB)
mc(T, L, 3, "Which sentence is NOT correct?", "Although it was late, but we kept talking.",
   ["Although she was tired, she finished the report.", "The film was long. However, nobody left early.", "I was busy, but I helped him."],
   "*although* and *but* do not go together in one sentence.", "*although* un *but* vienā teikumā kopā neiet.")
od(T, L, 3, "Put the words in order.", "the flight was delayed because of the fog", *HB,
   also=["because of the fog the flight was delayed"])
P("link_however")

# ───────────── Third conditional (B2.2) ─────────────
T = "Third conditional (if + had done, would have done)"
L = "B2.2"
C3 = ("A different past: *if* + *had* + 3rd form, *would / could / might have* + 3rd form. No *would* after *if*.",
      "Citāda pagātne: *if* + *had* + 3. forma, *would / could / might have* + 3. forma. Pēc *if* nav *would*.")
mc(T, L, 4, "Choose the correct option: The meeting was a disaster. If we ___ better, we might have got the contract.",
   "had prepared", ["would have prepared", "prepared"], *C3)
mc(T, L, 4, "Which sentence is NOT correct?", "If the hotel would have had a pool, we would have stayed longer.",
   ["If the hotel had been quieter, we would have stayed longer.", "If the weather had been warmer, we might have stayed longer.", "If we had had more money, we could have stayed longer."], *C3)
gp(T, L, 4, "The shop gave me the wrong size. If they ___ (check) the label, I ___ (not / have) to come back.",
   "had checked | 'd checked / wouldn't have had | would not have had", *C3)
gp(T, L, 4, "I didn't know you were a vegetarian. I ___ (cook) something else if you ___ (tell) me.",
   "would have cooked | 'd have cooked | would've cooked | could have cooked | might have cooked / had told | 'd told | had said | 'd said", *C3)
tx(T, L, 4, "Start with *If we had*: We didn't book early, so we didn't get tickets.",
   "If we had booked early, we would have got tickets. | If we had booked early, we would have got the tickets. | If we had booked early, we'd have got tickets. | If we had booked early, we'd have got the tickets. | If we had booked early, we could have got tickets. | If we had booked early, we could have got the tickets. | If we had booked early, we would have gotten tickets. | If we had booked early, we would have gotten the tickets. | If we had booked early, we could have gotten tickets. | If we had booked early, we could have gotten the tickets. | If we'd booked early, we would have got tickets. | If we'd booked early, we would have got the tickets. | If we'd booked early, we'd have got tickets. | If we'd booked early, we'd have got the tickets. | If we'd booked early, we could have got tickets. | If we'd booked early, we could have got the tickets. | If we'd booked early, we would have gotten tickets. | If we'd booked early, we would have gotten the tickets. | If we'd booked early, we could have gotten tickets. | If we'd booked early, we could have gotten the tickets. | If we had booked earlier, we would have got tickets. | If we had booked earlier, we would have got the tickets. | If we had booked earlier, we'd have got tickets. | If we had booked earlier, we'd have got the tickets. | If we had booked earlier, we could have got tickets. | If we had booked earlier, we could have got the tickets. | If we had booked earlier, we would have gotten tickets. | If we had booked earlier, we would have gotten the tickets. | If we had booked earlier, we could have gotten tickets. | If we had booked earlier, we could have gotten the tickets. | If we'd booked earlier, we would have got tickets. | If we'd booked earlier, we would have got the tickets. | If we'd booked earlier, we'd have got tickets. | If we'd booked earlier, we'd have got the tickets. | If we'd booked earlier, we could have got tickets. | If we'd booked earlier, we could have got the tickets. | If we'd booked earlier, we would have gotten tickets. | If we'd booked earlier, we would have gotten the tickets. | If we'd booked earlier, we could have gotten tickets. | If we'd booked earlier, we could have gotten the tickets. | We would have got tickets if we had booked early. | We would have got tickets if we'd booked early. | We would have got tickets if we had booked earlier. | We would have got tickets if we'd booked earlier. | We would have got the tickets if we had booked early. | We would have got the tickets if we'd booked early. | We would have got the tickets if we had booked earlier. | We would have got the tickets if we'd booked earlier. | We could have got tickets if we had booked early. | We could have got tickets if we'd booked early. | We could have got tickets if we had booked earlier. | We could have got tickets if we'd booked earlier. | We could have got the tickets if we had booked early. | We could have got the tickets if we'd booked early. | We could have got the tickets if we had booked earlier. | We could have got the tickets if we'd booked earlier.",
   "A different past: *If we had booked early, we would have got tickets.*", "Citāda pagātne: *If we had booked early, we would have got tickets.*")
tx(T, L, 4, "Start with *If I hadn't*: I missed the bus, so I was late for the interview.",
   "If I hadn't missed the bus, I wouldn't have been late for the interview. | If I hadn't missed the bus, I would not have been late for the interview. | If I hadn't missed the bus, I wouldn't have been late. | If I hadn't missed the bus, I would have been on time for the interview. | If I hadn't missed the bus, I would have been on time. | If I hadn't missed the bus, I'd have been on time for the interview. | If I hadn't missed the bus, I'd have been on time.", *C3)
od(T, L, 4, "Put the words in order.", "we would have won if our best player hadn't been injured", *C3,
   also=["if our best player hadn't been injured we would have won"])
mc(T, L, 4, "Choose the correct option: If she hadn't taken that photo, nobody ___ about the problem.", "would have known",
   ["had known", "would know about"], *C3)
P("c3")

# ───────────── Reported questions and requests (B2.2) ─────────────
T = "Reported questions and requests"
L = "B2.2"
RQ = ("Reported questions: statement order, no *do / did*, the tense moves back; yes/no questions with *if / whether*. *what to do* = what I should do.",
      "Atstāstīti jautājumi: apgalvojuma secība, bez *do / did*, laiks pāriet pagātnē; jā/nē jautājumi ar *if / whether*. *what to do* = ko man darīt.")
mc(T, L, 4, "'Have you ever worked abroad?' Which sentence reports the interviewer's question?", "She asked whether I had ever worked abroad.",
   ["She asked whether had I ever worked abroad.", "She asked whether I have ever worked abroad."], *RQ)
mc(T, L, 4, "'How do I turn this machine on?' Which sentence reports it?", "He asked me how to turn the machine on.",
   ["He asked me how to turn on the machine on.", "He asked me how do I turn the machine on."], *RQ)
gp(T, L, 4, "Report it: 'Will the results be ready by Monday?' → The client asked ___ the results would be ready by Monday.", "if | whether", *RQ)
gp(T, L, 4, "Report it: 'Why did you leave your last job?' → They asked me why I ___ (leave) my last job.", "had left | 'd left | left", *RQ)
tx(T, L, 4, "Report the question. Start with *She wanted to know*: 'Where can I buy a ticket?'",
   "She wanted to know where she could buy a ticket. | She wanted to know where to buy a ticket. | She wanted to know where she could buy tickets. | She wanted to know where she can buy a ticket.", *RQ)
tx(T, L, 4, "Report the question. Start with *The manager asked us*: 'Have you finished the report?'",
   "The manager asked us if we had finished the report. | The manager asked us whether we had finished the report. | The manager asked us if we'd finished the report. | The manager asked us whether we'd finished the report.", *RQ)
mc(T, L, 4, "Which sentence is NOT correct?", "The guide asked us did we want a break.",
   ["The guide asked us if we wanted a break.", "The guide asked us whether we needed water.", "The guide asked us where we were from."], *RQ)
od(T, L, 4, "Put the words in order.", "they asked me whether I could start on Monday", *RQ)
P("rep_q_yn")

# ───────────── Contrast, purpose, reason and result (B2.2) ─────────────
T = "Contrast, purpose, reason and result (whereas, in case, therefore)"
L = "B2.2"
RR = ("A result: *therefore, as a result, consequently* (often after a full stop or semicolon). A reason + noun: *due to, owing to, on account of*.",
      "Rezultāts: *therefore, as a result, consequently* (bieži pēc punkta vai semikola). Iemesls + lietvārds: *due to, owing to, on account of*.")
CT = ("*whereas / while*: two different facts side by side. *nevertheless*: something surprising after it.",
      "*whereas / while*: divi atšķirīgi fakti blakus. *nevertheless*: kaut kas pārsteidzošs pēc tā.")
IC = ("*in case* + present = to be ready if it happens.", "*in case* + tagadne = lai būtu gatavs, ja tas notiks.")
mc(T, L, 4, "Choose the correct option: My sister loves big cities, ___ I prefer the countryside.", "whereas", ["therefore", "in case"], *CT)
mc(T, L, 4, "Choose the correct option: The road was icy. ___, several cars slid off it.", "As a result", ["Whereas", "In spite of this result"], *RR)
mc(T, L, 4, "Choose the correct option: Take some cash ___ the card machine isn't working.", "in case", ["so that", "whereas"], *IC)
gp(T, L, 4, "Complete with one word: The match was postponed ___ to heavy rain.", "due | owing", *RR)
gp(T, L, 4, "Complete with one word: The plan was risky; ___, the board approved it.", "nevertheless | nonetheless | however | still | yet", *CT)
tx(T, L, 4, "Rewrite with *in case*: I'll write down your number. I might forget it.",
   "I'll write down your number in case I forget it. | I'll write down your number in case I should forget it. | I'll write your number down in case I forget it. | I will write down your number in case I forget it. | In case I forget it, I'll write down your number.", *IC)
tx(T, L, 4, "Join with *therefore*: The software was out of date. The company replaced it.",
   "The software was out of date; therefore, the company replaced it. | The software was out of date. Therefore, the company replaced it. | The software was out of date, and therefore the company replaced it. | The software was out of date; therefore the company replaced it. | The software was out of date. Therefore the company replaced it. | The software was out of date. The company therefore replaced it. | The software was out of date; the company therefore replaced it.", *RR)
mc(T, L, 4, "Which sentence is NOT correct?", "The train was cancelled due to it was snowing.",
   ["The flight was delayed due to fog.", "The school closed owing to the storm.", "We stayed in because the weather was bad."], *RR)
P("reason_result_b2")

# ───────────── Unreal time and preferences (B2.2) ─────────────
T = "Unreal time and preferences (it's high time, I'd rather)"
L = "B2.2"
HT = ("*It's (high / about) time* + person + past form = it should happen now: *It's time we left.*",
      "*It's (high / about) time* + persona + pagātnes forma = tam vajadzētu notikt tagad: *It's time we left.*")
RY = ("*I'd rather* + verb (my own choice); *I'd rather you* + past form (what I want another person to do).",
      "*I'd rather* + darbības vārds (mana izvēle); *I'd rather you* + pagātnes forma (ko gribu, lai dara cits).")
mc(T, L, 4, "Choose the correct option: It's almost midnight. It's time we ___ home.", "went", ["go", "will go"], *HT)
gp(T, L, 4, "Your shoes are falling apart. It's high time you ___ (buy) a new pair.", "bought", *HT)
mc(T, L, 4, "Choose the correct option: I'd rather you ___ the window. It's freezing.", "didn't open", ["don't open", "not to open"], *RY)
mc(T, L, 4, "Choose the correct option: I'd rather ___ by train than by bus.", "travel", ["to travel", "travelled"], *RY)
gp(T, L, 4, "I'd rather you ___ (not / smoke) in the car, please.", "didn't smoke | did not smoke", *RY)
tx(T, L, 4, "Start with *It's about time*: The council should fix the road outside our house.",
   "It's about time the council fixed the road outside our house. | It's about time the council repaired the road outside our house. | It is about time the council repaired the road outside our house. | It is about time the council fixed the road outside our house. | It's about time the council fixed the road.", *HT)
tx(T, L, 4, "Start with *I'd rather you*: Please don't call me after ten.",
   "I'd rather you didn't call me after ten. | I'd rather you didn't phone me after ten. | I'd rather you didn't ring me after ten. | I would rather you didn't call me after ten. | I'd rather you did not call me after ten. | I'd rather you didn't call me after 10.", *RY)
mc(T, L, 4, "Which sentence has a mistake?", "It's high time we start saving for a car.",
   ["It's high time we went home.", "It's high time you got a job.", "It's about time they repaired the lift."], *HT)
P("its_time_past")

save("thin-more-4.csv")
