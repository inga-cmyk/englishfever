"""More tasks for the thin "choose between two forms" topics (teacher, 18 December: more tasks, also a bit different kinds).
Part 1: Present simple or present continuous, A2.1 (7 tasks before). Kinds: mini dialogues, answer the situation, sentence pairs
matched with their meaning, word cards, find the mistake in a message, rewrite.
    cd docs/task-drafts/_src && python3 cmp_more_1.py      # writes docs/task-drafts/cmp-more-1.csv
    python3 docs/task-drafts/_src/assign_points.py cmp_more_1 cmp-more-1.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

# ───────────── Present simple or present continuous (A2.1) ─────────────
T = "Present simple or present continuous"
L = "A2.1"
NOW = ("*Look!*, *Listen!*, *now*: it is happening at this moment, so *am / is / are* + *-ing*.",
       "*Look!*, *Listen!*, *now*: tas notiek šobrīd, tātad *am / is / are* + *-ing*.")
HAB = ("*always, usually, every day*: a habit, so the present simple (*he works*, *I work*).",
       "*always, usually, every day*: ieradums, tātad Present Simple (*he works*, *I work*).")
BOTH = ("This moment: *am / is / are* + *-ing*. A habit or something always true: the present simple.",
        "Šis brīdis: *am / is / are* + *-ing*. Ieradums vai kaut kas, kas ir vienmēr: Present Simple.")

# choose: the situation decides; A2.1 recognition takes typical learner errors as wrong options (am wait, waiting without am: teacher, 18 December)
mc(T, L, 2, "Choose the correct option: Listen! Someone ___ at the door.", "is knocking", ["knocking", "knocks"], *NOW)
mc(T, L, 2, "Choose the correct option: My dad ___ coffee. He only drinks tea.", "doesn't drink", ["isn't drinking", "didn't drink"],
   "*He only drinks tea*: this is always true about him, so the present simple: *doesn't drink*.",
   "*He only drinks tea*: tas par viņu ir vienmēr, tātad Present Simple: *doesn't drink*.")
mc(T, L, 2, "Which sentence is correct?", "Sorry, I can't talk now. I'm driving.",
   ["Sorry, I can't talk now. I driving.", "Sorry, I can't talk now. I am drive."], *NOW)
# answer the situation (a short dialogue)
mc(T, L, 3, "A: Where's Anna? Choose the best answer for B.", "She's having a shower.",
   ["She has a shower.", "She has a shower every day."],
   "The question is about this moment, so the answer is too: *She's having a shower* (now).",
   "Jautājums ir par šo brīdi, tātad arī atbilde: *She's having a shower* (tagad).")
mc(T, L, 3, "Which sentence has a mistake?", "Look! She works in the garden.",
   ["She works in a bank.", "She is working at home today.", "She works every day."], *NOW)   # blind cmpmore1: is working … every day can be a temporary job
mc(T, L, 3, "Choose the correct option: (A message from Maria) Hi! I ___ for you at the station. Where are you?", "'m waiting",
   ["am wait", "waiting"], *NOW)
P("ps_pc")

# typed gaps: one or two forms in a short situation; the verb right after its gap, in brackets (teacher, 18 December)
gp(T, L, 3, "It's eight o'clock. Tom ___ (have) breakfast now. He always ___ (eat) at eight.",
   "is having | 's having / eats", *BOTH)
gp(T, L, 3, "We usually ___ (watch) TV in the evening.", "watch", *HAB)
gp(T, L, 3, "Please be quiet. I ___ (talk) on the phone.", "am talking | 'm talking", *NOW)
gp(T, L, 3, "___ it ___ (rain) now? Do I need an umbrella?", "Is / raining",
   "*now*: a question about this moment: *Is it raining?*", "*now*: jautājums par šo brīdi: *Is it raining?*")
gp(T, L, 3, "My sister ___ (not / eat) meat. She's a vegetarian.", "doesn't eat | does not eat",
   "*She's a vegetarian*: always true, so the present simple: *doesn't eat*.",
   "*She's a vegetarian*: tas ir vienmēr, tātad Present Simple: *doesn't eat*.")
P("ps_pc")

# word cards in a dialogue
gp(T, L, 2, "A: What ___ you ___? B: A letter to my grandma.", "are / writing",
   "B is writing the letter at this moment: *What are you writing?*", "B raksta vēstuli šobrīd: *What are you writing?*",
   bank=["are", "writing", "is", "write"])   # blind cmpmore1: do / write also grammatical
gp(T, L, 2, "How ___ you usually ___ to work?", "do / go", *HAB, bank=["do", "go", "are", "going"])
gp(T, L, 2, "Look! The children ___ ___ in the snow.", "are / playing", *NOW, bank=["are", "playing", "do", "play"])
P("ps_pc")

# sentence pairs: the same verb, two meanings
mt(T, L, 2, "Match each sentence with its meaning.",
   [("Tom plays the guitar.", "He can do it. It's his hobby."), ("Tom is playing the guitar.", "Listen! You can hear him."),
    ("Anna drives to work.", "That is how she gets there every day."), ("Anna is driving to work.", "She is in her car at this moment.")],
   *BOTH)
mt(T, L, 2, "Match each question with its answer.",
   [("What do you do?", "I'm a teacher."), ("What are you doing?", "I'm making a cake."),
    ("Where do you live?", "In a small town near Riga."), ("Where are you going?", "To the shop. I need bread.")],
   "*What do you do?* asks about your job. *What are you doing?* asks about this moment.",
   "*What do you do?* jautā par darbu. *What are you doing?* jautā par šo brīdi.")
P("ps_pc")

# write it: questions, corrections
tx(T, L, 3, "Make a yes/no question: Your brother works at night.", "Does your brother work at night? | Does your brother work nights?",
   "A question in the present simple: *Does* + he / she + verb without *-s*: *Does your brother work…?*",
   "Jautājums Present Simple: *Does* + he / she + darbības vārds bez *-s*: *Does your brother work…?*")
tx(T, L, 3, "Correct the mistake: Look! The bus comes.", "Look! The bus is coming. | Look, the bus is coming.", *NOW)
tx(T, L, 3, "Correct the mistake: We are having lunch at one o'clock every day.", "We have lunch at one o'clock every day.", *HAB)
P("ps_pc")

# word order
od(T, L, 2, "Put the words in order.", "what are you reading at the moment",
   "*at the moment* = now: *What are you reading?*", "*at the moment* = tagad: *What are you reading?*",
   also=["at the moment what are you reading"])
od(T, L, 2, "Put the words in order.", "my brother doesn't work on Saturdays",
   "A habit, so the present simple. Negative: *doesn't* + verb.", "Ieradums, tātad Present Simple. Noliegums: *doesn't* + darbības vārds.",
   also=["on Saturdays my brother doesn't work"])
P("ps_pc")

# ───────────── Present perfect or past simple (B1.1) ─────────────
T = "Present perfect or past simple"
L = "B1.1"
FIN = ("A finished time (*yesterday, last week, in 2019, ago, When…?*): past simple.",
       "Pabeigts laiks (*yesterday, last week, in 2019, ago, When…?*): Past Simple.")
UPTO = ("A time up to now (*ever, never, yet, since, for, so far*): present perfect.",
        "Laiks līdz šim brīdim (*ever, never, yet, since, for, so far*): Present Perfect.")
NEWS = ("The news first in the present perfect (*I've got a new job!*), then the details (when, where) in the past simple.",
        "Jaunums vispirms Present Perfect (*I've got a new job!*), tad detaļas (kad, kur) Past Simple.")

mc(T, L, 3, "Choose the correct option: A: I've got a new job! B: Great! When ___ it?", "did you get", ["have you got", "have you gotten"], *NEWS)
mc(T, L, 3, "A: Have you ever been to Italy? Choose the best answer for B.", "Yes, I went to Rome last summer.",
   ["Yes, I have been to Rome last summer.", "Yes, I have gone to Rome last summer."],
   "*Have you ever…?* asks about life up to now. The details (when) are in the past simple: *I went to Rome last summer.*",
   "*Have you ever…?* jautā par dzīvi līdz šim. Detaļas (kad) ir Past Simple: *I went to Rome last summer.*")
mc(T, L, 2, "Choose the correct option: (A message from a colleague) Hi! I ___ the report yesterday, so you can check it now.", "finished",
   ["have finished", "have been finishing"], *FIN)
mc(T, L, 3, "Which sentence is NOT correct?", "I have lost my keys last night.",
   ["I lost my wallet on the bus yesterday.", "I have lost my glasses, so I can't read this.", "I left my umbrella at work two days ago."],
   "*last night* is a finished time, so not the present perfect: *I lost my keys last night.*",
   "*last night* ir pabeigts laiks, tātad nevis Present Perfect: *I lost my keys last night.*")
mc(T, L, 2, "Choose the correct option: This is the best cake I ___.", "have ever eaten", ["ever eat", "am ever eating"],
   "*the best … I have ever…*: all my life up to now, so the present perfect.", "*the best … I have ever…*: visa dzīve līdz šim, tātad Present Perfect.")
mc(T, L, 2, "Which sentence is correct?", "I haven't seen him since we left school.",
   ["I didn't see him since we left school.", "I don't see him since we left school."], *UPTO)
P("pp_ps_now")

gp(T, L, 3, "We ___ (move) here in 2019, and we ___ (live) here since then.",
   "moved / have lived | 've lived | have been living | 've been living",
   "*in 2019*: a finished time, so *moved*. *since then*: up to now, so *have lived*.",
   "*in 2019*: pabeigts laiks, tātad *moved*. *since then*: līdz šim brīdim, tātad *have lived*.")
gp(T, L, 3, "___ you ___ (see) the new Bond film yet? I ___ (watch) it last Saturday.", "Have / seen / watched",
   "*yet*: up to now, so *Have you seen…?* *last Saturday*: a finished time, so *watched*.",
   "*yet*: līdz šim brīdim, tātad *Have you seen…?* *last Saturday*: pabeigts laiks, tātad *watched*.")
gp(T, L, 3, "My grandma ___ (never / use) a smartphone, but last week she ___ (send) me a text!",
   "has never used | 's never used / sent",
   "*never* (in her life up to now): *has never used*. *last week*: a finished time, so *sent*.",
   "*never* (visā dzīvē līdz šim): *has never used*. *last week*: pabeigts laiks, tātad *sent*.")
gp(T, L, 3, "How long ___ you ___ (know) your best friend? Where ___ you ___ (meet)?", "have / known / did / meet",
   "*How long*: up to now, so *have you known*. *Where did you meet?*: one moment in the past.",
   "*How long*: līdz šim brīdim, tātad *have you known*. *Where did you meet?*: viens brīdis pagātnē.")
P("pp_ps")

gp(T, L, 2, "I ___ ___ my phone. Can I use yours for a minute?", "have / lost",
   "The result is important now (I have no phone): *I have lost my phone.*", "Rezultāts ir svarīgs tagad (man nav telefona): *I have lost my phone.*",
   bank=["have", "lost", "was", "losing"])
gp(T, L, 2, "When ___ she ___ working here?", "did / start", *FIN, bank=["did", "start", "has", "started"])
P("pp_ps")

mt(T, L, 2, "Match each sentence with its meaning.",
   [("I've lived in Riga for ten years.", "I still live there."), ("I lived in Riga for ten years.", "Now I live somewhere else."),
    ("Have you finished the report?", "I want to know if it is ready now."), ("Did you finish the report on time?", "I am asking about last Friday's deadline.")],
   "Present perfect: the time is not finished (*I still live there*, *ready now*). Past simple: the time is finished.",
   "Present Perfect: laiks nav beidzies (*I still live there*, *ready now*). Past Simple: laiks ir beidzies.")
mt(T, L, 2, "Match each question with its answer.",
   [("Have you ever been to London?", "Yes, twice."), ("When did you go to London?", "In 2019."),
    ("How long have you lived here?", "Since I was a child."), ("How long did you live there?", "Five years. Then we moved.")],
   "*Have you ever…?*, *How long have you…?*: up to now. *When did you…?*, *How long did you…?*: a finished time.",
   "*Have you ever…?*, *How long have you…?*: līdz šim brīdim. *When did you…?*, *How long did you…?*: pabeigts laiks.")
P("pp_ps")

tx(T, L, 3, "Correct the mistake in the verb: Sorry, I can't come to the party. I have broken my leg last week.",
   "Sorry, I can't come to the party. I broke my leg last week. | I broke my leg last week. | broke", *FIN)
tx(T, L, 3, "Rewrite in one sentence with *since*: I started learning English in 2020. I'm still learning it.",
   "I have been learning English since 2020. | I've been learning English since 2020. | I have learned English since 2020. | I've learned English since 2020. | I have learnt English since 2020. | I've learnt English since 2020.",
   "*since* + the start, and it is still true: the present perfect (*have been learning*).",
   "*since* + sākums, un tas joprojām notiek: Present Perfect (*have been learning*).")
tx(T, L, 3, "Make a question with *When*: She has moved to Spain.", "When did she move to Spain?", *FIN)
P("pp_ps")

od(T, L, 2, "Make a question: put the words in order.", "have you ever lost your passport on holiday", *UPTO,
   also=["on holiday have you ever lost your passport"])
P("pp_ps_now")

# ───────────── Present perfect simple or continuous (B2.1) ─────────────
T = "Present perfect simple or continuous"
L = "B2.1"
ACT = ("How long, the activity itself (*all morning, for weeks*): *have been + -ing*. How many, the result (*three, so far*): *have* + 3rd form.",
       "Cik ilgi, pati darbība (*all morning, for weeks*): *have been + -ing*. Cik daudz, rezultāts (*three, so far*): *have* + 3. forma.")
STATE = ("State verbs (*know, have* = own, *own, believe*) do not take *-ing*: *I've known her for years.*",
         "Stāvokļa darbības vārdi (*know, have* = piederēt, *own, believe*) nav ar *-ing*: *I've known her for years.*")

mc(T, L, 2, "Choose the correct option: I ___ this book for weeks, but I'm only on page 50.", "'ve been reading", ["'ve read", "read"],
   "*for weeks* and not finished: the activity, so *I've been reading*.",
   "*for weeks*, un nav pabeigts: darbība, tātad *I've been reading*.")   # blind cmpmore1: Have you worked all night? also possible
mc(T, L, 3, "A: You two seem to get on really well. Choose the best answer for B: Yes, we ___ each other since university.", "'ve known",
   ["'ve been knowing", "know"], *STATE)
mc(T, L, 3, "Which sentence is NOT correct?", "She's been owning the shop since 2015.",
   ["She's had her own business for years.", "She's been running a café since 2019.", "She's worked in shops since she left school."],
   "*own* is a state verb, so no *-ing*: *She's owned the shop since 2015.* (*run, work* are activities: both forms are fine.)",
   "*own* ir stāvokļa darbības vārds, tātad bez *-ing*: *She's owned the shop since 2015.* (*run, work* ir darbības: der abas formas.)")   # blind cmpmore1: been writing three books can be right
mc(T, L, 2, "Choose the correct option: I ___ the whole series twice, so I know exactly how it ends.", "'ve watched",
   ["'ve been watching", "watch"], *ACT)
P("pp_ppc")

gp(T, L, 3, "I ___ (try) to call the bank all morning, but nobody ___ (answer) yet.",
   "have been trying | 've been trying | have tried | 've tried / has answered | 's answered", *ACT)
gp(T, L, 3, "Our team ___ (work) on this project since January, and so far we ___ (complete) two of the four stages.",
   "has been working | 's been working | has worked | 's worked | have been working | 've been working / have completed | 've completed", *ACT)
gp(T, L, 3, "How many times ___ you ___ (check) your phone this morning?", "have / checked",
   "*How many times*: a number, so *have you checked*.", "*How many times*: skaits, tātad *have you checked*.")
P("pp_ppc")

gp(T, L, 2, "Sorry, I ___ ___ your message yet. I'll do it tonight.", "haven't / read",
   "*yet*, a finished action that has not happened: *I haven't read it yet.*", "*yet*, pabeigta darbība, kas vēl nav notikusi: *I haven't read it yet.*",
   bank=["haven't", "read", "been", "reading"])
gp(T, L, 2, "He's out of breath because he's ___ ___.", "been / running",
   "You can see the effect of an activity now: *he's been running*.", "Tagad redzamas darbības sekas: *he's been running*.",
   bank=["been", "running", "run", "ran"])
P("pp_ppc")

mt(T, L, 2, "Match each sentence with its meaning.",
   [("I've read your report.", "I can give you my comments now."), ("I've been reading your report.", "I haven't got to the end yet."),
    ("She's been living abroad for a few months.", "It may not be permanent."), ("She's lived abroad for most of her life.", "It is a long, settled situation.")],
   "Simple: the action is complete or the situation is permanent. Continuous: the activity is unfinished or temporary.",
   "Simple: darbība ir pabeigta vai situācija ir pastāvīga. Continuous: darbība nav pabeigta vai ir īslaicīga.")
mt(T, L, 2, "Match each question with its answer.",
   [("How long have you been waiting?", "About twenty minutes."), ("How many interviews have you had?", "Three so far."),
    ("What have you been doing?", "Just tidying up the kitchen."), ("What have you done to your hair?", "I've had it cut.")],
   *ACT)
P("pp_ppc")

tx(T, L, 3, "Correct the mistake: I've been owning this car for ten years.",
   "I've had this car for ten years. | I have had this car for ten years. | I've owned this car for ten years. | I have owned this car for ten years.", *STATE)
tx(T, L, 3, "Rewrite in one sentence with *for*: It started raining three hours ago. It's still raining.",
   "It has been raining for three hours. | It's been raining for three hours. | It has rained for three hours. | It's rained for three hours.",
   "Started in the past and still going on, with *for*: *It has been raining for three hours.*",
   "Sākās pagātnē un joprojām turpinās, ar *for*: *It has been raining for three hours.*")
tx(T, L, 3, "Correct the mistake in this email: Dear Ms Lee, I have been sending you three emails this week, but I have not received a reply.",
   "Dear Ms Lee, I have sent you three emails this week, but I have not received a reply. | Dear Ms Lee, I've sent you three emails this week, but I have not received a reply. | I have sent | I've sent | Dear Ms Lee, I sent you three emails this week, but I have not received a reply. | I sent",
   "*three emails*: a number, so the simple form: *I have sent*.", "*three emails*: skaits, tātad Simple forma: *I have sent*.")
P("pp_ppc")

od(T, L, 2, "Put the words in order.", "how long have you been learning to drive",
   "*How long* + an activity that is still going on: *have you been learning*.", "*How long* + darbība, kas joprojām turpinās: *have you been learning*.")
P("pp_ppc")

save("cmp-more-1.csv")
