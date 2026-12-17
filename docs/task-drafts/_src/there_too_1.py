"""Two new topics (teacher, 16 December): There is, there are, there was, there were (A2.1, A2.2; Murphy 37, 38, 84) and
Too … to, … enough to (B1.1; Murphy 103). Should have / could have done needed no new tasks: its 25 tasks move from More modals.
    cd docs/task-drafts/_src && python3 there_too_1.py      # writes docs/task-drafts/there-too-1.csv
    python3 docs/task-drafts/_src/assign_points.py there_too_1 there-too-1.csv"""
from lib import rows, save, gp, od, mc, tx, mt

POINT_OF = []
def P(point):
    while len(POINT_OF) < len(rows): POINT_OF.append(point)
def point_of(row): return POINT_OF[row]

# ───────────── There is, there are (A2.1) ─────────────
T = "There is, there are, there was, there were"
L = "A2.1"
ONE = ("One thing: *there is* (*there's*). Two or more: *there are*.", "Viena lieta: *there is* (*there's*). Divas vai vairāk: *there are*.")
Q1 = ("Question: *Is there* + one thing, *Are there* + two or more.", "Jautājums: *Is there* + viena lieta, *Are there* + divas vai vairāk.")
LVIR = ("To say that something is in a place, start with *There is / There are*, not *In my town is* or *have*.",
        "Lai pateiktu, ka kaut kas kaut kur ir, sāc ar *There is / There are*. Tulkojot burtiski \"Manā pilsētā ir…\", gribas *In my town is* vai *have*.")

mc(T, L, 2, "Which sentence is correct?", "Is there a cash machine near the station?",
   ["Are there a cash machine near the station?", "Is near the station a cash machine?", "Has a cash machine near the station?"], *Q1)
mc(T, L, 2, "Choose the correct option: There ___ two bathrooms in our new flat.", "are", ["is", "has"],
   "*two bathrooms*: two things, so *there are*.", "*two bathrooms*: divas lietas, tātad *there are*.")
gp(T, L, 3, "In my street ___ ___ a good Italian restaurant.", "there / is",
   *LVIR, bank=["there", "is", "are", "have"])
gp(T, L, 3, "___ ___ any milk in the fridge? I want a coffee.", "Is / there",
   "*milk* is one mass, not two or more things: *Is there any milk?*", "*milk* nav skaitāms (nav divas vai vairāk lietas): *Is there any milk?*",
   bank=["Is", "there", "Are", "it"])
gp(T, L, 3, "Sorry, there ___ any free tables right now. (not / be)", "aren't | are not",
   "*tables*: two or more, so *there aren't* (*are not*).", "*tables*: vairākas lietas, tātad *there aren't* (*are not*).")
tx(T, L, 3, "Make a yes/no question: There is a gym in your hotel.", "Is there a gym in your hotel?", *Q1)
tx(T, L, 3, "Make it negative: There are many shops in my village.",
   "There aren't many shops in my village. | There are not many shops in my village.",
   "Negative: *there aren't* (*are not*) + two or more things.", "Noliegums: *there aren't* (*are not*) + vairākas lietas.")
od(T, L, 2, "Put the words in order to make a question.", "how many hotels are there in your town",
   "A question with *How many* + two or more: *How many hotels are there…?*", "Jautājums ar *How many* + vairākas lietas: *How many hotels are there…?*",
   also=["how many hotels in your town are there"])   # blind th1216: second order accepted
od(T, L, 2, "Put the words in order.", "there is a supermarket next to my office", *LVIR,
   also=["next to my office there is a supermarket", "is there a supermarket next to my office"])   # blind th1216: without big, office and supermarket swapped gave another sentence
mt(T, L, 2, "Match each question with its answer.",
   [("Is there a lift in the hotel?", "No, there isn't. Take the stairs."), ("Is the lift working today?", "No, it isn't. It's broken."),
    ("Are there any towels in the room?", "Yes, there are. They're in the bathroom."), ("Are the towels clean?", "Yes, they are. They're new.")],
   "*Is there…?* asks if something exists: *Yes, there is. / No, there isn't.* *Is the lift…?* asks about a thing we know: *Yes, it is. / No, it isn't.*",
   "*Is there…?* jautā, vai kaut kas ir: *Yes, there is. / No, there isn't.* *Is the lift…?* jautā par zināmu lietu: *Yes, it is. / No, it isn't.*")
mc(T, L, 3, "Which sentence has a mistake?", "In my town have many old churches.",
   ["There is a nice beach near our hotel.", "There are two bakeries in my street.", "Our village has a small cinema."], *LVIR)
gp(T, L, 2, "Look! There ___ a spider on your shoulder. (be)", "is | 's",
   "*a spider*: one thing, so *there is* (*there's*).", "*a spider*: viena lieta, tātad *there is* (*there's*).")
gp(T, L, 3, "How many students ___ ___ in your English class now?", "are / there",
   "A question with *How many* + two or more: *How many … are there?*", "Jautājums ar *How many* + vairākas lietas: *How many … are there?*",
   bank=["are", "there", "is", "it"])   # blind th1216: the open gap took are studying
P("there_is")

# ───────────── There was, there were; a lot of; there or it (A2.2) ─────────────
L = "A2.2"
PAST = ("In the past: *there was* + one thing or a mass (*snow, traffic*), *there were* + two or more.",
        "Pagātnē: *there was* + viena lieta vai neskaitāms (*snow, traffic*), *there were* + vairākas lietas.")
mc(T, L, 2, "Choose the correct option: There ___ a lot of snow last winter.", "was", ["were", "had", "is"], *PAST)
mc(T, L, 2, "Choose the correct option: There ___ some great bands at the festival last summer.", "were", ["was", "had", "are"], *PAST)
gp(T, L, 3, "When I arrived at the party, there ___ only three people in the room. (be)", "were", *PAST)
gp(T, L, 3, "___ ___ any problems with your hotel room last night?", "Were / there", *PAST, bank=["Were", "there", "Was", "it"])
tx(T, L, 3, "Make it negative: There was a lot of traffic this morning.",
   "There wasn't a lot of traffic this morning. | There was not a lot of traffic this morning. | There wasn't much traffic this morning. | There was not much traffic this morning.",
   "Negative in the past: *there wasn't* (*was not*). *traffic* is a mass: *was*, not *were*.", "Noliegums pagātnē: *there wasn't* (*was not*). *traffic* nav skaitāms: *was*, nevis *were*.")
mc(T, L, 3, "Which sentence is correct?", "There is a lot of noise in the street.",
   ["There are a lot of noise in the street.", "Is a lot of noise in the street.", "There have a lot of noise in the street."],
   "*noise* is a mass, not two or more things: *there is a lot of noise*.", "*noise* nav skaitāms: *there is a lot of noise*.")
P("there_is")
gp(T, L, 3, "Complete with *there* or *it*: There's a new café on my street. ___ is open until midnight.", "It",
   "*There is* says that something exists. Then we talk about the same café with *it*.", "*There is* pasaka, ka kaut kas ir. Par to pašu kafejnīcu tālāk runā ar *it*.")
P("there_it")
od(T, L, 2, "Put the words in order.", "there were a lot of tourists in the museum", *PAST,
   also=["in the museum there were a lot of tourists"])   # blind th1216: old tourists in the town
P("there_is")

# ───────────── Too … to, … enough to (B1.1) ─────────────
T = "Too … to, … enough to"
L = "B1.1"
TOO = ("*too* + adjective + *to* + verb: it is not possible.", "*too* + īpašības vārds + *to swim, to drive*…: tas nav iespējams.")
EN = ("*enough* comes after the adjective: *old enough to*, not *enough old*.", "*enough* ir aiz īpašības vārda: *old enough to*, nevis *enough old*.")
FOR = ("A person goes before *to* with *for*: *too heavy for me to lift*.", "Cilvēku pievieno ar *for*: *too heavy for me to lift*.")
mc(T, L, 2, "Choose the correct option: The sea is ___ cold to swim in today, so let's go for a walk instead.", "too", ["enough", "too much"], *TOO)
mc(T, L, 2, "Choose the correct option: My son is only sixteen, so he isn't ___ to drive yet.", "old enough", ["enough old", "so old"], *EN)
mc(T, L, 3, "Which sentence is correct?", "This suitcase is too heavy for me to lift.",
   ["This suitcase is too heavy for me lift.", "This suitcase is too heavy that I can lift it.", "This suitcase is too much heavy for me to lift."], *FOR)
mc(T, L, 3, "Which sentence has a mistake?", "She isn't enough tall to reach the top shelf.",
   ["He's too young to watch this film alone.", "We were too tired to cook dinner last night.", "They're rich enough to buy a second house."],
   "*enough* comes after the adjective: *tall enough to*, not *enough tall*.", "*enough* ir aiz īpašības vārda: *tall enough to*, nevis *enough tall*.")
mc(T, L, 2, "Choose the correct option: The film was ___ for the children to watch, so we switched it off.", "too scary", ["enough scary", "too much scary"],
   "*too* + adjective: *too scary*. Not *too much* before an adjective, and *enough* goes after it.",
   "*too* + īpašības vārds: *too scary*. Pirms īpašības vārda nav *too much*, un *enough* ir aiz tā.")
mc(T, L, 3, "Choose the correct option: The restaurant was too expensive ___ us to eat there every week.", "for", ["to", "that"],
   "A person goes before *to* with *for*: *too expensive for us to eat there*.", "Cilvēku pievieno ar *for*: *too expensive for us to eat there*.")
gp(T, L, 3, "Complete with one word in each gap: I'm sorry, I'm ___ busy ___ talk now. Can I call you back in an hour?", "too / to", *TOO)
gp(T, L, 3, "Write the missing word: Our flat isn't big ___ for a family of five, so we're looking for a new one.", "enough", *EN)
tx(T, L, 4, "Say it another way with *enough*: Lisa is too young to go to the concert alone.",
   "Lisa isn't old enough to go to the concert alone. | Lisa is not old enough to go to the concert alone. | Lisa isn't old enough to go to the concert on her own. | Lisa is not old enough to go to the concert on her own. | Lisa isn't old enough to go to the concert by herself. | Lisa is not old enough to go to the concert by herself.",
   "*too young* = *not old enough*: *enough* after the adjective.", "*too young* = *not old enough*: *enough* aiz īpašības vārda.")   # blind th1216: the bracket gave all three words
gp(T, L, 3, "Write the missing word: It's too dark ___ me to read in here. Can you turn on the light?", "for",
   "A person goes before *to* with *for*: *too dark for me to read*.", "Cilvēku pievieno ar *for*: *too dark for me to read*.")
gp(T, L, 3, "The shop was ___ ___ ___ get into, so we waited outside.", "too / crowded / to", *TOO, bank=["too", "crowded", "to", "enough", "for"])
gp(T, L, 3, "She's eighty, but she isn't ___ ___ ___ learn new things.", "too / old / to", *TOO, bank=["too", "old", "to", "enough", "for"])
gp(T, L, 3, "Are you ___ ___ ___ climb that mountain? It takes eight hours.", "fit / enough / to", *EN, bank=["fit", "enough", "to", "too", "for"])
gp(T, L, 3, "There weren't ___ ___ for everyone, so some of us had to stand.", "enough / chairs",
   "*enough* comes before a thing: *enough chairs*.", "*enough* ir pirms lietas: *enough chairs*.",
   bank=["enough", "chairs", "too", "very"])   # blind th1216: space enough is old-fashioned but correct
od(T, L, 2, "Put the words in order.", "the water wasn't warm enough to swim in", *EN)
od(T, L, 2, "Put the words in order.", "she was too nervous to say anything at the meeting", *TOO,
   also=["at the meeting she was too nervous to say anything", "she was too nervous at the meeting to say anything", "was she too nervous to say anything at the meeting"])
od(T, L, 3, "Put the words in order.", "this flat is too expensive for us to rent",
   "A person goes before *to* with *for*: *too expensive for us to rent*.", "Cilvēku pievieno ar *for*: *too expensive for us to rent*.",
   also=["this flat is too expensive to rent for us", "is this flat too expensive for us to rent"])
od(T, L, 3, "Put the words in order to make a question.", "are you old enough to vote in your country", *EN,
   also=["in your country are you old enough to vote", "are you old enough in your country to vote"])
tx(T, L, 4, "Say it another way with *enough*: The ladder is too short to reach the roof.",
   "The ladder isn't long enough to reach the roof. | The ladder is not long enough to reach the roof. | The ladder isn't tall enough to reach the roof. | The ladder is not tall enough to reach the roof.",
   "*too short* = *not long enough*: *enough* after the adjective.", "*too short* = *not long enough*: *enough* aiz īpašības vārda.")
tx(T, L, 4, "Say it another way with *too*: I'm not old enough to rent a car.", "I'm too young to rent a car. | I am too young to rent a car.",
   "*not old enough* = *too young*.", "*not old enough* = *too young*.")
tx(T, L, 4, "Join the sentences with *too … to*: It was very windy. We couldn't play tennis.",
   "It was too windy to play tennis. | It was too windy for us to play tennis. | It was too windy for me to play tennis.", *TOO)
mt(T, L, 2, "Match each sentence with what it means.",
   [("The bag is too heavy to carry.", "I can't carry it."), ("The bag is light enough to carry.", "I can carry it."),
    ("The bag isn't big enough for my laptop.", "My laptop doesn't fit in it."), ("The bag is too expensive for me.", "I can't buy it.")],   # blind th1216: too big / too heavy both fitted I can't carry it
   "*too* = more than is good: it is a problem. *enough* = as much as we need.", "*too* = vairāk nekā vajag: tā ir problēma. *enough* = tik, cik vajag.")
P("too_to")

if __name__ == "__main__":
    save("there-too-1.csv")
    print(len(rows), "rows")
