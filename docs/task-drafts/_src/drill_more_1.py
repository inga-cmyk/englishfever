"""Over-drilled sentences get a similar task in another situation, and thin popular topics get at least 8 more tasks
(teacher, 18 December: "for every drilled example at least one similar task, only another situation, so it does not get boring";
"look at topic popularity: if a topic has only 8 sentences, at least 8 more should have been added long ago").
Real data (~/efanalysis/an7.php, an8.php, 18 December): one learner met fu-B11-5a-r5 19 times, c-2638 / c-2985 15 times, c-2593 14 times;
the point had no other task, so the same sentence came back.
    cd docs/task-drafts/_src && python3 drill_more_1.py      # writes docs/task-drafts/drill-more-1.csv
    python3 docs/task-drafts/_src/assign_points.py drill_more_1 drill-more-1.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

# ───────────── Future: a plan already arranged (B1.1) — twins of fu-B11-5a-r5 ("Sorry, ___ Anna at 6. We booked a table") ─────────────
T = "Future: will, going to, present continuous"
L = "B1.1"
ARR = ("A plan already fixed with another person (a booking, a time, a ticket): the present continuous: *I'm meeting…*",
       "Plāns, kas jau norunāts ar kādu (rezervācija, laiks, biļete): Present Continuous: *I'm meeting…*")
mc(T, L, 3, "Choose the correct option: A: Can you help me move on Saturday? B: Sorry, I can't. ___ my parents in Liepāja. I've already bought the train ticket.",
   "I'm visiting", ["I visit", "I'll visit"], *ARR)
mc(T, L, 3, "Choose the correct option: A: Shall we go for a walk after work? B: I'd love to, but ___ the dentist at half past five.",
   "I'm seeing", ["I see", "I'll see"], *ARR)
gp(T, L, 3, "We can't come to your party on Friday. We ___ (fly) to Spain that morning. The flight is at seven.",
   "are flying | 're flying | are going to fly | 're going to fly | will be flying | 'll be flying", *ARR)
P("fut_arr")

# ───────────── Present perfect or past simple (B1.1) ─────────────
T = "Present perfect or past simple"
L = "B1.1"
# twins of c-2638 / c-2985 ("I ___ a horse / a marathon. Never in my life."): the third form of an irregular verb; typical wrong forms wanted
V3 = ("*never* about all my life up to now: *have never* + the 3rd form. Irregular verbs have their own 3rd form: *ride – rode – ridden*.",
      "*never* par visu dzīvi līdz šim: *have never* + 3. forma. Neregulāriem darbības vārdiem ir sava 3. forma: *ride – rode – ridden*.")
mc(T, L, 2, "Choose the correct option: My dad loves boats, but he ___ on a plane. He's afraid of flying.", "has never flown",
   ["has never flew", "has never flied"],
   "*never* about his life up to now: *has never* + the 3rd form. *fly – flew – flown*.",
   "*never* par viņa dzīvi līdz šim: *has never* + 3. forma. *fly – flew – flown*.")
mc(T, L, 2, "Choose the correct option: I ___ snow! In my country it's always warm.", "have never seen", ["have never saw", "have never seed"],
   "*never* about my life up to now: *have never* + the 3rd form. *see – saw – seen*.",
   "*never* par manu dzīvi līdz šim: *have never* + 3. forma. *see – saw – seen*.")
gp(T, L, 3, "Anna ___ (never / eat) sushi. She wants to try it tonight.", "has never eaten | 's never eaten | hasn't ever eaten | has not ever eaten",
   "*never* about her life up to now: *has never* + the 3rd form. *eat – ate – eaten*.",
   "*never* par viņas dzīvi līdz šim: *has never* + 3. forma. *eat – ate – eaten*.")
gp(T, L, 3, "I ___ (never / write) a poem, but I'd like to try one day.", "have never written | 've never written | haven't ever written | have not ever written",
   "*never* about my life up to now: *have never* + the 3rd form. *write – wrote – written*.",
   "*never* par manu dzīvi līdz šim: *have never* + 3. forma. *write – wrote – written*.")
P("v3")
# twins of c-3371 ("I ___ that office from 2018 to 2021. Now I work elsewhere."): finished period = past simple
DONE = ("*from … to …* and it is over now: the past simple.", "*from … to …* un tagad tas ir beidzies: Past Simple.")
gp(T, L, 3, "My aunt ___ (teach) at our school from 2010 to 2016. Now she is retired.", "taught | was teaching", *DONE)
mc(T, L, 3, "Choose the correct option: We ___ in a flat in the city centre for five years. Then we moved to a house in the country.",
   "lived", ["have lived", "have been living"],
   "*Then we moved*: those five years are over, so the past simple: *lived*.",
   "*Then we moved*: tie pieci gadi ir beigušies, tātad Past Simple: *lived*.")
P("pp_ps_now")
# twins of c-3392 ("I ___ Anna since primary school, and we are still friends"): a state up to now with since / for
UP = ("Still true now, with *since* or *for*: the present perfect: *have known, have had*.",
      "Joprojām ir spēkā, ar *since* vai *for*: Present Perfect: *have known, have had*.")
gp(T, L, 3, "We ___ (have) our dog since 2020. He's part of the family.", "have had | 've had", *UP)
mc(T, L, 3, "Choose the correct option: Tom and I ___ each other for twenty years, and we still meet every week.",
   "have known", ["know", "knew"], *UP)
tx(T, L, 3, "Correct the mistake: I know my neighbour since we were children.",
   "I have known my neighbour since we were children. | I've known my neighbour since we were children.", *UP)
P("pp_for_since")

# ───────────── Modal verbs (B1.1) — twins of c-2593 ("Correct the mistake: I will can help you tomorrow.") ─────────────
T = "Modal verbs: can, should, must, have to"
L = "B1.1"
ABLE = ("*can* has no future form. After *will*: *will be able to* + verb.", "*can* nav nākotnes formas. Pēc *will*: *will be able to* + darbības vārds.")
tx(T, L, 3, "Correct the mistake: My sister will can drive next year.",
   "My sister will be able to drive next year. | My sister'll be able to drive next year. | Next year my sister will be able to drive. | My sister is going to be able to drive next year. | My sister's going to be able to drive next year. | My sister can drive next year. | Next year my sister can drive.", *ABLE)
mc(T, L, 3, "Choose the correct option: The doctor says I ___ play football again in two weeks.", "'ll be able to", ["'ll can", "'ll could"], *ABLE)
mc(T, L, 3, "Which sentence is correct?", "When you finish the course, you'll be able to read English books.",
   ["When you finish the course, you'll can read English books.", "When you finish the course, you'll could read English books."], *ABLE)
P("be_able")

# ───────────── Narrative tenses with past perfect continuous (B2.1) ─────────────
T = "Narrative tenses with past perfect continuous"
L = "B2.1"
# twins of c-2666 / c-2983 ("The ground / floor was wet. It ___ in the night."): a result seen later, an activity before it
SEEN = ("We see the result (wet, tired, dirty) at a moment in the past. The activity before it: *had been* + *-ing*.",
        "Rezultātu (slapjš, noguris, netīrs) redzam brīdī pagātnē. Darbība pirms tam: *had been* + *-ing*.")
mc(T, L, 3, "Choose the correct option: When I came home, the kitchen smelled of smoke, but nobody was there. My son ___ pancakes and then gone out with his friends.",
   "had been making", ["was making", "has been making"], *SEEN)
mc(T, L, 3, "Choose the correct option: The children's faces were red when they came in. They ___ in the snow for hours.",
   "had been playing", ["were playing", "have been playing"], *SEEN)
gp(T, L, 4, "When I saw Kate, she was smiling, but her eyes were red. She ___ (cry).", "had been crying | 'd been crying | had cried | 'd cried", *SEEN)
gp(T, L, 4, "By the time the taxi came, we ___ (stand) in the rain for half an hour.", "had been standing | 'd been standing | had stood | 'd stood",
   "*By the time … for half an hour*: an activity that went on up to a moment in the past: *had been standing*.",
   "*By the time … for half an hour*: darbība, kas turpinājās līdz kādam brīdim pagātnē: *had been standing*.")
tx(T, L, 4, "Correct the mistake: When the manager arrived, the customer was waiting for forty minutes and was very angry.",
   "When the manager arrived, the customer had been waiting for forty minutes and was very angry. | When the manager arrived, the customer had been waiting for forty minutes and he was very angry. | When the manager arrived, the customer had been waiting for forty minutes and she was very angry. | When the manager arrived, the customer'd been waiting for forty minutes and was very angry.",
   "*for forty minutes* up to the moment the manager arrived: *had been waiting*, not *was waiting*.",
   "*for forty minutes* līdz brīdim, kad ieradās vadītājs: *had been waiting*, nevis *was waiting*.")
P("pastpc")
CMPV = ("*had been* + *-ing*: an activity before that moment, maybe not finished. *had* + 3rd form: done and finished, often with a number.",
        "*had been* + *-ing*: darbība pirms tā brīža, varbūt nepabeigta. *had* + 3. forma: izdarīts un pabeigts, bieži ar skaitu.")
mc(T, L, 4, "Choose the correct option: By lunchtime, Ben ___ three cups of coffee, so he felt a bit nervous.", "had drunk",
   ["had been drinking", "was drinking"], *CMPV)
gp(T, L, 4, "When we got to the cinema, the film ___ (already / start), so we missed the beginning.", "had already started | 'd already started",
   "*already … so we missed the beginning*: finished before we came: *had already started*.",
   "*already … so we missed the beginning*: notika pirms mēs atnācām: *had already started*.")
od(T, L, 3, "Put the words in order.", "she had been studying all night so she was very tired",
   "*had been studying*: the activity before the moment in the past (she was tired).",
   "*had been studying*: darbība pirms tā brīža pagātnē (viņa bija nogurusi).")
P("pastpc_vs")

# ───────────── Subject and verb (A2.1) — twins of c-2101 / c-2102 / c-2095 / c-2100 and +10 ─────────────
T = "Subject and verb (my friend lives, my friends live)"
L = "A2.1"
ONE = ("One person (*my mother, Tom, he, she*): the verb ends in *-s*: *works, lives, goes*.",
       "Viena persona (*my mother, Tom, he, she*): darbības vārdam galotne *-s*: *works, lives, goes*.")
MANY = ("Two or more people (*Tom and Anna, my friends, they*): the verb without *-s*: *work, live, go*.",
        "Divas vai vairāk personas (*Tom and Anna, my friends, they*): darbības vārds bez *-s*: *work, live, go*.")
gp(T, L, 2, "Complete with the correct form of the verb: My father ___ (work) in a bank.", "works", *ONE)
gp(T, L, 2, "Complete with the correct form of the verb: Lisa and her husband ___ (have) two cats.", "have", *MANY)
gp(T, L, 2, "Complete with the correct form of the verb: My cousins ___ (play) basketball on Saturdays.", "play", *MANY)
gp(T, L, 2, "Complete with the correct form of the verb: Our teacher ___ (go) to work by bike.", "goes", *ONE)
mc(T, L, 2, "Choose the correct option: My grandparents ___ in a small village.", "live", ["lives", "living"], *MANY)
mc(T, L, 2, "Choose the correct option: My sister ___ to school by bus.", "goes", ["go", "going"], *ONE)
mc(T, L, 2, "Which sentence is NOT correct?", "My parents watches the news every evening.",
   ["My parents drink coffee every morning.", "My parents work in Riga.", "My parents speak English."], *MANY)
mc(T, L, 2, "Which sentence is NOT correct?", "My brother play the guitar.",
   ["My brother likes music.", "My brother works in a shop.", "My brother lives in Riga."], *ONE)
tx(T, L, 3, "Rewrite with My parents: My mother cooks dinner every day.", "My parents cook dinner every day.", *MANY)
P("agr_basic")
EVERY = ("*Everybody, nobody, somebody* = one group, so the verb ends in *-s*: *Everybody likes…*",
         "*Everybody, nobody, somebody* = viena grupa, tātad darbības vārdam galotne *-s*: *Everybody likes…*")
mc(T, L, 2, "Choose the correct option: Everybody in my family ___ pizza.", "likes", ["like", "liking"], *EVERY)
gp(T, L, 2, "Complete with the correct form of the verb: Nobody in our office ___ (smoke) these days.", "smokes", *EVERY)
P("indef_sing")

# ───────────── Present continuous (A2.2) ─────────────
T = "Present continuous"
L = "A2.2"
PC = ("It is happening now: *am / is / are* + verb + *-ing*.", "Tas notiek tagad: *am / is / are* + darbības vārds + *-ing*.")
PCQ = ("A question about now: *Am / Is / Are* + person + verb + *-ing*?", "Jautājums par tagad: *Am / Is / Are* + persona + darbības vārds + *-ing*?")
mc(T, L, 2, "Choose the correct option: Shh! The baby ___.", "is sleeping", ["sleeping", "is sleep"], *PC)
mc(T, L, 2, "Which sentence is NOT correct?", "We are wait for the bus.",
   ["We are waiting for a taxi.", "We are standing at the bus stop.", "We are looking at the timetable."], *PC)
gp(T, L, 3, "Can you call back later? We ___ (have) dinner.", "are having | 're having", *PC)
gp(T, L, 3, "___ Peter ___ (work) right now? His car isn't here.", "Is / working", *PCQ)
gp(T, L, 3, "Turn off the TV, please. Nobody ___ (watch) it.", "is watching | 's watching",
   "*Nobody* + *is* + verb + *-ing*: nobody is doing it now.", "*Nobody* + *is* + darbības vārds + *-ing*: neviens to tagad nedara.")
tx(T, L, 3, "Make a question with Where: They are going.", "Where are they going?", *PCQ)
od(T, L, 2, "Make a question: put the words in order.", "why are you laughing", *PCQ)
P("pc_form")
FA = ("A plan with a fixed time or place: the present continuous: *I'm meeting Tom on Friday.*",
      "Plāns ar noteiktu laiku vai vietu: Present Continuous: *I'm meeting Tom on Friday.*")
gp(T, L, 3, "I ___ (see) the doctor at ten tomorrow. I've got an appointment.", "am seeing | 'm seeing | am going to see | 'm going to see | will be seeing | 'll be seeing",
   "A plan with a fixed time (*at ten tomorrow*, an appointment): the present continuous: *I'm seeing the doctor.*",
   "Plāns ar noteiktu laiku (*at ten tomorrow*, pieraksts): Present Continuous: *I'm seeing the doctor.*")
P("fut_arr")

# ───────────── Past simple or past continuous (A2.2) ─────────────
T = "Past simple or past continuous"
L = "A2.2"
LONG = ("The longer action in progress: *was / were* + *-ing*. The short action in the middle of it: the past simple.",
        "Garākā darbība, kas notika: *was / were* + *-ing*. Īsā darbība tās vidū: Past Simple.")
NOWP = ("At a time in the past, in the middle of an action: *was / were* + *-ing*.",
        "Kādā brīdī pagātnē, darbības vidū: *was / were* + *-ing*.")
mc(T, L, 2, "Choose the correct option: At eight o'clock last night I ___ a film.", "was watching", ["watching", "was watch"], *NOWP)
mc(T, L, 2, "Choose the correct option: The film started at seven and finished at nine. At eight, we ___ it.", "were watching",
   ["watched", "are watching"], *NOWP)
gp(T, L, 3, "The phone ___ (ring) while I ___ (take) a shower.", "rang / was taking", *LONG)
gp(T, L, 3, "I ___ (see) an old friend when I ___ (walk) through the park.", "saw / was walking", *LONG)
mc(T, L, 2, "Choose the correct option: I called you at ten yesterday, but you didn't answer. What ___?", "were you doing", ["you were doing", "was you doing"], *NOWP)
mc(T, L, 3, "Which sentence is NOT correct?", "I was cutting my finger while I made dinner.",
   ["I burnt my hand while I was cooking.", "I broke a glass while I was washing up.", "I dropped my phone while I was running."], *LONG)
tx(T, L, 3, "Join the sentences with when: I was having breakfast. The postman came.",
   "I was having breakfast when the postman came. | When the postman came, I was having breakfast. | When the postman came I was having breakfast. | When I was having breakfast, the postman came. | When I was having breakfast the postman came. | The postman came when I was having breakfast.", *LONG)
od(T, L, 2, "Put the words in order.", "we were driving home when it started to snow", *LONG,
   also=["when it started to snow we were driving home", "it started to snow when we were driving home", "when we were driving home it started to snow"])
P("pastc_when")

# ───────────── Present perfect or past simple (A2.2) ─────────────
T = "Present perfect or past simple"
L = "A2.2"
FINA = ("A finished time (*yesterday, last week, ago, in 2020*) or *When…?*: the past simple.",
        "Pabeigts laiks (*yesterday, last week, ago, in 2020*) vai *When…?*: Past Simple.")
EXP = ("*ever, never* = in your life up to now: *have / has* + the 3rd form.", "*ever, never* = dzīvē līdz šim: *have / has* + 3. forma.")
mc(T, L, 2, "Choose the correct option: I ___ my grandma last Sunday.", "visited", ["have visited", "visit"], *FINA)
mc(T, L, 2, "Choose the correct option: ___ you ever ___ to London?", "Have / been", ["Did / be", "Were / been"], *EXP)
gp(T, L, 3, "We ___ (buy) a new car two weeks ago.", "bought", *FINA)
gp(T, L, 3, "___ you ever ___ (try) Latvian grey peas?", "Have / tried", *EXP)
gp(T, L, 3, "When ___ you ___ (start) learning English?", "did / start", *FINA)
mc(T, L, 3, "A: Have you ever been to Paris? Choose the best answer for B.", "Yes, I went there in 2022.",
   ["Yes, I have been there in 2022.", "Yes, I have gone there in 2022."],
   "*in 2022* is a finished time, so the past simple: *I went there in 2022*.", "*in 2022* ir pabeigts laiks, tātad Past Simple: *I went there in 2022*.")
mc(T, L, 2, "Choose the correct option: Oh no! I ___ my keys. Now I can't open the door.", "have lost", ["have lose", "am losing"],
   "The result is important now (I can't open the door): *I have lost my keys.*", "Rezultāts ir svarīgs tagad (nevaru atvērt durvis): *I have lost my keys.*")
tx(T, L, 3, "Correct the mistake: I have seen this film last year.", "I saw this film last year. | Last year I saw this film.", *FINA)
P("pp_ps")

save("drill-more-1.csv")
