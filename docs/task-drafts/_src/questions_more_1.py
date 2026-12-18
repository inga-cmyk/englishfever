"""Everyday questions, A2.1 (teacher, 18 December: How do you do? is confused with How are you?; What do you do? / What are you doing?).
Topic Auxiliary verbs (be, do, have), point q_wh: the step "Questions: word order" had too few tasks to use.
    cd docs/task-drafts/_src && python3 questions_more_1.py      # writes docs/task-drafts/questions-more-1.csv
    python3 docs/task-drafts/_src/assign_points.py questions_more_1 questions-more-1.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

T = "Auxiliary verbs: be, do, have (Are you…? Do you…? Have you…?)"
L = "A2.1"
HOW = ("*How are you?* asks how someone is (*Fine, thanks.*). *How do you do?* is only for a formal first meeting, and the answer is *How do you do?* too.",
       "*How are you?* jautā, kā cilvēkam klājas (*Fine, thanks.*). *How do you do?* saka tikai oficiālā pirmajā tikšanās reizē, un atbilde arī ir *How do you do?*")
JOB = ("*What do you do?* asks about your job. *What are you doing?* asks about this moment.",
       "*What do you do?* jautā par darbu. *What are you doing?* jautā par šo brīdi.")
WH = ("Question word + *do / does* + person + verb: *What does she do?*", "Jautājuma vārds + *do / does* + persona + darbības vārds: *What does she do?*")

mt(T, L, 2, "Match each question with its answer.",
   [("How are you?", "Fine, thanks. And you?"), ("How do you do?", "How do you do? Nice to meet you."),
    ("What do you do?", "I'm a nurse."), ("What are you doing?", "I'm cooking dinner.")],
   "*How are you?*: how someone is. *How do you do?*: a formal hello. *What do you do?*: your job. *What are you doing?*: now.",
   "*How are you?*: kā klājas. *How do you do?*: oficiāls sveiciens. *What do you do?*: darbs. *What are you doing?*: tagad.")
mc(T, L, 2, "You meet your friend Anna in the street. Choose the best question.", "Hi Anna! How are you?",
   ["Hi Anna! How do you do?", "Hi Anna! How you are?"], *HOW)
mc(T, L, 3, "Choose the correct option: A: How do you do? B: ___", "How do you do? Nice to meet you.",
   ["I'm a manager.", "I do it every day."], *HOW)
P("q_wh")

gp(T, L, 2, "A: How ___ (be) your parents? B: They're fine, thanks.", "are",
   "*parents* = they, so *How are your parents?*", "*parents* = they, tātad *How are your parents?*")
gp(T, L, 3, "A: What ___ your sister ___ (do)? B: She's a doctor.", "does / do", *WH)
gp(T, L, 2, "A: How ___ you? B: Not bad, thanks.", "are", *HOW, bank=["are", "do", "is"])
P("q_wh")

mc(T, L, 2, "Which question asks about a job?", "What does she do?", ["What is she doing?", "How is she?"],
   "*What does she do?* asks about her job. *What is she doing?* asks about now. *How is she?* asks how she feels.",
   "*What does she do?* jautā par darbu. *What is she doing?* jautā par šo brīdi. *How is she?* jautā, kā viņai klājas.")
mc(T, L, 3, "Choose the correct option: A: ___? B: I'm 25.", "How old are you", ["How many years do you have", "How old you are"],
   "Age in English: *How old are you?* *I'm 25.* (not *have*).", "Vecums angliski: *How old are you?* *I'm 25.* Tulkojot burtiski gribas *have*, bet angliski saka ar *be*.")
P("q_wh")

od(T, L, 2, "Put the words in order.", "what does your brother do", *WH)
tx(T, L, 3, "Make a question with *How*: My grandmother is fine, thanks.", "How is your grandmother? | How's your grandmother? | How is she? | How's she? | How is your grandmother today? | How's your grandmother today?",
   "*How* + *is* + person: *How is your grandmother?*", "*How* + *is* + persona: *How is your grandmother?*")
P("q_wh")

save("questions-more-1.csv")
