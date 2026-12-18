"""Batch 3a of "a popular topic needs more than 8 sentences" (teacher, 18 December, "sāc"): the A2-B1 topics learners use most.
Live bank before (evidence tasks, ~/efanalysis/an8.php): quantity A2.1 12, verb_patterns A2.1 12, cmp_ps_pc B1.1 12, used_to B1.1 12,
present_continuous B1.1 18 (315 answers), conj_linkers A2.2 14, question_tags A2.2 13, subject_object_q A2.2 15.
    cd docs/task-drafts/_src && python3 thin_more_3.py      # writes docs/task-drafts/thin-more-3.csv
    python3 docs/task-drafts/_src/assign_points.py thin_more_3 thin-more-3.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

# ───────────── Quantity (A2.1) ─────────────
T = "Quantity: some, any, much, many, enough"
L = "A2.1"
FEW = ("*a few* + things you can count (*a few eggs*); *a little* + things you cannot count (*a little sugar*).",
       "*a few* + lietas, ko var saskaitīt (*a few eggs*); *a little* + lietas, ko nevar saskaitīt (*a little sugar*).")
mc(T, L, 2, "Choose the correct option: We need ___ eggs for the cake.", "a few", ["a little", "a few of"], *FEW)
mc(T, L, 2, "Choose the correct option: Can I have ___ sugar in my coffee, please?", "a little", ["a few", "few"], *FEW)
gp(T, L, 2, "Write *a few* or *a little*: I have ___ friends in Riga.", "a few", *FEW)
gp(T, L, 2, "Write *a few* or *a little*: There's ___ cheese in the fridge.", "a little", *FEW)
P("a_few")
SA = ("*some* in positive sentences; *any* in questions and negatives.",
      "*some* apstiprinājuma teikumos; *any* jautājumos un noliegumos.")
mc(T, L, 2, "Choose the correct option: Are there ___ shops near your house?", "any", ["much", "a"], *SA)
gp(T, L, 2, "Write *some* or *any*: We haven't got ___ coffee. Can you buy ___ ?", "any / some | any", *SA)
mc(T, L, 2, "Which sentence has a mistake?", "There isn't some water in the bottle.",
   ["There isn't any milk in the fridge.", "There is some juice in the glass.", "Is there any tea in the pot?"], *SA)
tx(T, L, 3, "Make it negative: There are some apples in the bag.",
   "There aren't any apples in the bag. | There are not any apples in the bag. | There are no apples in the bag.", *SA)
P("count_unc")

# ───────────── Verb patterns (A2.1) ─────────────
T = "Verb patterns: -ing or to"
L = "A2.1"
VP = ("*want* + *to* + verb (*want to go*); *like, love, hate, enjoy* + verb + *-ing* (*like swimming*).",
      "*want* + *to* + darbības vārds (*want to go*); *like, love, hate, enjoy* + darbības vārds + *-ing* (*like swimming*).")
mc(T, L, 2, "Choose the correct option: I want ___ a new phone.", "to buy", ["buy", "buying"], *VP)
mc(T, L, 2, "Choose the correct option: My sister enjoys ___ in the morning.", "running", ["run", "to running"], *VP)
gp(T, L, 2, "We want ___ (visit) Paris next summer.", "to visit", *VP)
gp(T, L, 2, "My son hates ___ (do) his homework.", "doing | to do", *VP)
mc(T, L, 2, "Which sentence has a mistake?", "Anna enjoys to cook for her friends.",
   ["Anna likes dancing at parties.", "Anna wants to buy a new bike.", "Anna loves reading in bed."], *VP)
tx(T, L, 3, "Correct the mistake: I want learning English.", "I want to learn English. | I want to study English.", *VP)
od(T, L, 2, "Put the words in order.", "my parents love walking in the forest", *VP)
tx(T, L, 3, "Say it another way in one sentence with *enjoy*: Reading is my favourite free-time activity.",
   "I enjoy reading. | I really enjoy reading. | I enjoy reading in my free time. | I enjoy reading in my spare time. | I enjoy reading books. | I enjoy reading books in my free time. | Reading is something I enjoy in my free time.", *VP)
P("vp_like_ing")

# ───────────── Past simple or past continuous (B1.1) ─────────────
T = "Past simple or past continuous"
L = "B1.1"
WHEN = ("The longer action in progress: *was / were* + *-ing*. The short action that happened in the middle of it: the past simple.",
        "Garākā darbība, kas notika: *was / were* + *-ing*. Īsā darbība, kas notika tās vidū: Past Simple.")
SEQ = ("One finished action after another, or a whole finished action: the past simple.",
       "Pabeigtas darbības cita pēc citas vai visa pabeigta darbība: Past Simple.")
mc(T, L, 3, "Choose the correct option: While I ___ for the bus, it started to rain.", "was waiting", ["waited", "am waiting"], *WHEN)
mc(T, L, 3, "Choose the correct option: When the film ended, we ___ up and went home.", "got", ["were getting", "had got"], *SEQ)
gp(T, L, 3, "Sara ___ (cut) her finger while she ___ (make) a salad.", "cut / was making", *WHEN)
gp(T, L, 3, "The lights suddenly ___ (go) out while we ___ (have) dinner.", "went / were having", *WHEN)
gp(T, L, 3, "I ___ (open) the door, ___ (turn) on the light and ___ (see) a big spider.", "opened / turned / saw", *SEQ)
mc(T, L, 3, "Which sentence is NOT correct?", "When I was arriving at the office, I made a coffee.",
   ["When I got home, I took a shower.", "When she finished work, she called me.", "When the bus came, we got on."], *SEQ)
tx(T, L, 3, "Join the sentences with *while*: Tom was cycling to work. He saw an accident.",
   "Tom saw an accident while he was cycling to work. | While Tom was cycling to work, he saw an accident. | While he was cycling to work, Tom saw an accident. | While Tom was cycling to work he saw an accident. | Tom saw an accident while cycling to work. | While cycling to work, Tom saw an accident.", *WHEN)
od(T, L, 3, "Put the words in order.", "she was talking on the phone when the doorbell rang", *WHEN,
   also=["when the doorbell rang she was talking on the phone"])
P("pastc_when")

# ───────────── Used to (B1.1) ─────────────
T = "Used to and be used to"
L = "B1.1"
UT = ("A past habit or state that is not true now: *used to* + verb. Questions and negatives: *did / didn't* + *use to*.",
      "Pagātnes ieradums vai stāvoklis, kas tagad vairs nav: *used to* + darbības vārds. Jautājumi un noliegumi: *did / didn't* + *use to*.")
mc(T, L, 3, "Choose the correct option: I ___ coffee, but now I drink it every morning.", "didn't use to like",
   ["didn't used to like", "wasn't use to like"], *UT)
mc(T, L, 3, "Choose the correct option: This café ___ a bookshop. They changed it last year.", "used to be", ["use to be", "was used to be"], *UT)
gp(T, L, 3, "Complete with *used to* and the verb: When I was a child, I ___ (play) in the street every day.", "used to play", *UT)
gp(T, L, 3, "Complete with *use to* or *used to*: Did you ___ (have) long hair at school?", "use to have", *UT)
tx(T, L, 3, "Make a question with *What*: He used to do a lot of sport.",
   "What did he use to do? | What did he use to do a lot of?", *UT)
tx(T, L, 3, "Rewrite with *used to*: My grandfather was a fisherman, but he isn't now.",
   "My grandfather used to be a fisherman. | My grandfather used to be a fisherman, but he isn't now. | My grandfather used to be a fisherman, but he isn't any more. | My grandfather used to be a fisherman, but not now. | My grandfather used to work as a fisherman.", *UT)
mc(T, L, 3, "Which sentence is NOT correct?", "We use to go camping every summer when I was young.",
   ["We used to have a small boat when I was young.", "We didn't use to travel abroad when I was young.", "We used to visit my grandma every Sunday."], *UT)
od(T, L, 3, "Put the words in order.", "there used to be a cinema in our town", *UT,
   also=["in our town there used to be a cinema"])
P("used_to")

# ───────────── Present continuous (B1.1) ─────────────
T = "Present continuous"
L = "B1.1"
NOWB = ("Happening now or around now (this week, these days): *am / is / are* + *-ing*.",
        "Notiek tagad vai šajā laikā (šonedēļ, pēdējā laikā): *am / is / are* + *-ing*.")
TEMP = ("A temporary situation (*this month, at the moment*): the present continuous, even if it is not happening this second.",
        "Pagaidu situācija (*this month, at the moment*): Present Continuous, pat ja tas nenotiek tieši šajā sekundē.")
mc(T, L, 3, "Choose the correct option: My car is at the garage, so I ___ the bus to work this week.", "'m taking",
   ["take", "was taking"], *TEMP)
mc(T, L, 3, "Choose the correct option: It ___ dark. Let's go home.", "'s getting",
   ["gets", "get"],
   "A change that is happening now: *It's getting dark.*", "Pārmaiņa, kas notiek tagad: *It's getting dark.*")
gp(T, L, 3, "I ___ (read) a really good book at the moment. I'll lend it to you when I finish.", "am reading | 'm reading", *TEMP)
gp(T, L, 3, "Anna can't come to the phone. She ___ (put) the baby to bed.", "is putting | 's putting", *NOWB)
gp(T, L, 3, "Why ___ you ___ (wear) sunglasses? It's raining!", "are / wearing", *NOWB)
tx(T, L, 3, "Make a question with *Who*: Lisa is talking to someone on the phone.",
   "Who is Lisa talking to on the phone? | Who is Lisa talking to? | Who's Lisa talking to on the phone? | Who's Lisa talking to? | Who is Lisa speaking to on the phone? | Who is Lisa speaking to?",
   "A question about now with *Who*: *Who is Lisa talking to?*", "Jautājums par tagad ar *Who*: *Who is Lisa talking to?*")
mc(T, L, 3, "Which sentence is NOT correct?", "My brother is live with us this month.",
   ["My brother is working from home this month.", "My brother is looking for a new job.", "My brother is learning to drive these days."], *TEMP)
P("pc_form")
FAB = ("A plan already fixed with another person or with a time: *I'm meeting…, We're leaving…*",
       "Plāns, kas jau norunāts ar kādu vai ar laiku: *I'm meeting…, We're leaving…*")
gp(T, L, 3, "We ___ (leave) for the airport at five tomorrow morning, so we're going to bed early.",
   "are leaving | 're leaving | are going to leave | 're going to leave | leave", *FAB)
P("fut_arr")

# ───────────── However, although, because of (A2.2) ─────────────
T = "However, although, because of"
L = "A2.2"
HOW = ("*However* starts a new sentence (*However, …*). *Although* joins two parts in one sentence.",
       "*However* sāk jaunu teikumu (*However, …*). *Although* savieno divas daļas vienā teikumā.")
BEC = ("*because* + a full sentence (*because it was snowing*); *because of* + a noun (*because of the snow*).",
       "*because* + pilns teikums (*because it was snowing*); *because of* + lietvārds (*because of the snow*).")
mc(T, L, 2, "Choose the correct option: The flat is small. ___, it has a lovely view.", "However", ["Although", "Because"], *HOW)
mc(T, L, 2, "Choose the correct option: ___ the film was long, it wasn't boring.", "Although", ["However", "Because of"], *HOW)
gp(T, L, 2, "Complete with one word: ___ I studied a lot, I didn't pass the test.", "Although | Though | While", *HOW)
P("link_however")
mc(T, L, 2, "Choose the correct option: The school was closed ___ the storm.", "because of", ["because", "because the"], *BEC)
mc(T, L, 2, "Choose the correct option: I was late ___ my alarm didn't ring.", "because", ["because of", "however"], *BEC)
gp(T, L, 2, "Complete with *because* or *because of*: We stayed inside ___ the heat.", "because of", *BEC)
tx(T, L, 3, "Correct the mistake: The train was late because of it was snowing.",
   "The train was late because it was snowing. | The train was late because of the snow. | The train was late because of snow.", *BEC)
od(T, L, 2, "Put the words in order.", "we didn't go to the beach because of the wind", *BEC,
   also=["because of the wind we didn't go to the beach"])
P("because_of")

# ───────────── Question tags (A2.2) ─────────────
T = "Question tags (isn't it? don't you?)"
L = "A2.2"
TAG = ("A positive sentence takes a negative tag (*You're tired, aren't you?*); a negative sentence takes a positive tag (*She isn't here, is she?*). Use the same helping verb.",
       "Apstiprinājuma teikumam ir nolieguma piebilde (*You're tired, aren't you?*); nolieguma teikumam apstiprinājuma (*She isn't here, is she?*). Tas pats palīgdarbības vārds.")
mc(T, L, 2, "Choose the correct option: Your brother works in a bank, ___?", "doesn't he", ["isn't he", "don't he"], *TAG)
mc(T, L, 2, "Choose the correct option: You didn't call me yesterday, ___?", "did you", ["didn't you", "do you"], *TAG)
mc(T, L, 2, "Choose the correct option: We're late again, ___?", "aren't we", ["isn't it", "don't we"], *TAG)
gp(T, L, 2, "Complete the question tag: Your parents can speak English, ___ they?", "can't | cannot", *TAG)
gp(T, L, 2, "Complete the question tag: It wasn't very expensive, ___ it?", "was", *TAG)
gp(T, L, 2, "Complete the question tag: Maria lives near you, ___ she?", "doesn't", *TAG)
tx(T, L, 3, "Add a short question at the end to check you are right: They went to the concert.", "They went to the concert, didn't they?", *TAG)
tx(T, L, 3, "Add a short question at the end to check you are right: You aren't hungry.", "You aren't hungry, are you? | You're not hungry, are you?", *TAG)
P("tag_basic")

# ───────────── Subject and object questions (A2.2) ─────────────
T = "Subject and object questions"
L = "A2.2"
SQ = ("Asking WHO or WHAT did the action: no *do / does / did* (*Who called you?*). Asking about the other person or thing: with *do / does / did* (*Who did you call?*).",
      "Jautājot, KURŠ vai KAS darīja: bez *do / does / did* (*Who called you?*). Jautājot par otru personu vai lietu: ar *do / does / did* (*Who did you call?*).")
mc(T, L, 2, "Choose the correct option: ___ the cake? It's delicious!", "Who made", ["Who did made", "Who make"], *SQ)
mc(T, L, 2, "Choose the correct option: What ___ at the shop? Show me!", "did you buy", ["you bought", "did you bought"], *SQ)
mc(T, L, 2, "Anna met Peter at the party. Which question asks about Peter?", "Who did Anna meet at the party?",
   ["Who met Anna at the party?", "Who did meet Anna at the party?"], *SQ)
gp(T, L, 2, "Complete the question with one word: Who ___ (win) the match yesterday? Our team won!", "won", *SQ)
gp(T, L, 2, "Complete the question with one word: Who ___ you see at the station? I saw Mark.", "did", *SQ)
tx(T, L, 3, "Ask about the person who did it, with *Who*: Lisa sent me these flowers.", "Who sent you these flowers? | Who sent you the flowers? | Who sent me these flowers? | Who sent these flowers?", *SQ)
tx(T, L, 3, "Ask about the thing, with *What*: Tom ate my sandwich.", "What did Tom eat?", *SQ)
mc(T, L, 3, "Which question is NOT correct?", "Who did broke the window?",
   ["Who lives in that house?", "Who told you the news?", "Who wrote this letter?"], *SQ)
P("q_subject")

save("thin-more-3.csv")
