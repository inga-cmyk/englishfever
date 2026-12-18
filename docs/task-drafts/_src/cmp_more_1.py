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
mc(T, L, 3, "Which sentence has a mistake?", "She is working in a bank every day.",
   ["She works in a bank.", "She is working at home today.", "She works every day."], *HAB)
mc(T, L, 3, "Choose the correct option: (A message from Maria) Hi! I ___ for you at the station. Where are you?", "'m waiting",
   ["am wait", "waiting"], *NOW)
P("ps_pc")

# typed gaps: one or two forms in a short situation; the verb right after its gap, in brackets (teacher, 18 December)
gp(T, L, 3, "It's eight o'clock. Tom ___ (have) breakfast now. He always ___ (eat) at eight.",
   "is having / eats | 's having / eats", *BOTH)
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
   bank=["are", "writing", "do", "write"])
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
tx(T, L, 3, "Make a question: Your brother works at night.", "Does your brother work at night?",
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

save("cmp-more-1.csv")
