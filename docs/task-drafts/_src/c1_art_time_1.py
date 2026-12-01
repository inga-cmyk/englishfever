"""C1 articles, topic 4 of 4: Articles with time and transport (teacher, 1 December 2026). Hewings, Advanced Grammar in Use
(3rd ed.), "A / an, the and zero article 3" B-D: days, months, holidays; seasons; It was a ... / the ...; times of day;
by + transport and communication. Our own sentences. Where both forms are correct (in (the) summer, by (the) evening,
(the) morning in general) no task asks for one of them. Options only from the card."""
from lib import gp, mc, mt, od, tx, note, save, LV_BY_FILE
T = "Articles with time and transport"
L = "C1"
ORD = "Put the words in order."
LV_BY_FILE["c1-art-time-1.csv"] = set("""bites visa jokos profesija diennakts goga kopumā abiem burts cipariem diviem izruna nesakot skaitli uzsver Bites Izgudrojums Kafija Visa artikula artikulu debesu veidu gludeklis gramatikas izgudrojumu kafija kafijas likumi medus modelis nosaukums paveikusi saules gaisma tases te troksnis valsts lauki vakardienas vietas klimats visu lietu grupu zvaigzne Apraksts Jokos Profesija pulkstenis Goga glezna slavens amatu apraksts pasaka aprakstu tikai jaunu noteikta pareizi prasa amata nosaukumam Diennakts Tikai citiem gada pirmdiena transports transporta veids vilciens izgudrojums neizrunā kāda kādā kura kuru konkrēta konkrētā nākamā pagājušā diena dienā rīts rīta vakars gadalaiks svētki""".split())

# ── choose (7) ──
mc(T, L, 4, "Which sentence has a mistake?", "She was born in spring of 1990.",
   ["We met on a Tuesday, I think, but I'm not sure which.", "Let's meet at midnight under the station clock.",
    "I'll see you again in the New Year."],
   "*in spring* or *in the spring*, but when we say which one: *in the spring of 1990*.",
   "*in spring* vai *in the spring*, bet ja sakām, kurš: *in the spring of 1990*.")
mc(T, L, 4, "Choose the correct option: They got married on ___ first Saturday after her graduation.", "the",
   ["a", "—"],
   "A particular day that we specify: *the first Saturday after her graduation*.",
   "Konkrēta diena, ko precizējam: *the first Saturday after her graduation*.")
mc(T, L, 4, "Choose the correct option: It happened on ___ Monday in March, but I can't remember which one.", "a",
   ["the", "—"],
   "*a Monday* = one Monday, we don't know or don't care which. *on Monday* = last or next Monday.",
   "*a Monday* = kāda pirmdiena, nezinām vai nav svarīgi, kura. *on Monday* = pagājušā vai nākamā pirmdiena.")
mc(T, L, 4, "Which sentence has a mistake?", "We always go skiing in the January.",
   ["I waited all morning for the plumber.", "We usually travel by train.",
    "It was a summer full of surprises."],
   "Months have no article: *in January*. *the January* only with a description (*the January we moved*).",
   "Mēnešiem artikula nav: *in January*. *the January* tikai ar aprakstu (*the January we moved*).")
mc(T, L, 4, "Choose the correct option: It's been ___ long morning, and it's only half past ten.", "a",
   ["the", "—"],
   "*a* + adjective + *morning* = this morning compared with other mornings: *It's been a long morning.*",
   "*a* + īpašības vārds + *morning* = šis rīts salīdzinājumā ar citiem: *It's been a long morning.*")
mc(T, L, 4, "Choose the correct option: I'll send you the signed contract by ___ post tomorrow.", "—",
   ["the", "a"],
   "*by* + means of communication or transport, no article: *by post, by email, by train*.",
   "*by* + saziņas vai transporta veids, bez artikula: *by post, by email, by train*.")
mc(T, L, 4, "Which sentence has a mistake?", "He goes to work by his car every day.",
   ["She came on the 8:15 train.", "We'll be home by midday.",
    "Let's take the bus; it's quicker."],
   "*by car* has no article and no *his*: *He goes to work by car* (or *in his car*).",
   "*by car* ir bez artikula un bez *his*: *He goes to work by car* (vai *in his car*).")

# ── type one word (5) ──
gp(T, L, 3, "Write *a*, *an* or *the*: I first went to Rome in ___ summer of 2015.", "the",
   "A season that we specify: *the summer of 2015*.",
   "Gadalaiks, ko precizējam: *the summer of 2015*.")
gp(T, L, 4, "Write *a*, *an* or *the*: Business is quiet now, but we'll be busy again in ___ New Year.", "the",
   "*in the New Year* = early next year.",
   "*in the New Year* = nākamā gada sākumā.")
gp(T, L, 4, "Write *a*, *an* or *the*: That was ___ Christmas to remember: the turkey caught fire.", "a",
   "*It / That was a* + noun + description = special compared with others: *That was a Christmas to remember.*",
   "*It / That was a* + lietvārds + apraksts = īpašs salīdzinājumā ar citiem: *That was a Christmas to remember.*")
gp(T, L, 4, "Write *a*, *an* or *the*: We arrived on ___ last Friday before the festival started.", "the",
   "A particular day that we specify: *the last Friday before the festival*.",
   "Konkrēta diena, ko precizējam: *the last Friday before the festival*.")
gp(T, L, 3, "Write *a*, *an* or *the*: Sorry I'm late. I've had ___ terrible morning.", "a",
   "*a terrible morning* = this morning compared with others.",
   "*a terrible morning* = šis rīts salīdzinājumā ar citiem.")

# ── type the sentence (3) ──
tx(T, L, 4, "Correct the sentence: Let's meet at the midnight by the old clock.",
   "Let's meet at midnight by the old clock.",
   "Times of day like *midnight, midday, noon, dawn* have no article after *at*: *at midnight*.",
   "Diennakts laikiem kā *midnight, midday, noon, dawn* pēc *at* artikula nav: *at midnight*.")
tx(T, L, 4, "Correct the sentence: We usually go to the coast by the train.",
   "We usually go to the coast by train. | We usually take the train to the coast. | We usually go to the coast on the train. | We usually go by train to the coast.",
   "*by* + transport, no article: *by train*. With *take*: *take the train*.",
   "*by* + transports, bez artikula: *by train*. Ar *take*: *take the train*.")
tx(T, L, 4, "Correct the sentence: Our shop is closed at the Easter.",
   "Our shop is closed at Easter. | Our shop's closed at Easter. | Our shop is closed over Easter. | Our shop is closed for Easter.",
   "Holidays have no article: *at Easter, at Christmas*.",
   "Svētkiem artikula nav: *at Easter, at Christmas*.")

# ── drag: word cards (8) ──
gp(T, L, 4, "Our flight was on ___ Tuesday after Easter, so the airport was quiet.", "the",
   "A particular day that we specify: *the Tuesday after Easter*.",
   "Konkrēta diena, ko precizējam: *the Tuesday after Easter*.",
   bank=["a", "the", "—"])
gp(T, L, 4, "In ___ autumn of 2020, we travelled round Spain by ___ car.", "the / —",
   "A season we specify: *the autumn of 2020*. *by car*: no article.",
   "Gadalaiks, ko precizējam: *the autumn of 2020*. *by car*: bez artikula.",
   bank=["the", "—", "a"])
gp(T, L, 4, "I waited ___ morning for a call, and it finally came at ___ midnight.", "all / —",
   "*all morning* (more usual than *all the morning*); *at midnight*: no article.",
   "*all morning* (biežāk nekā *all the morning*); *at midnight*: bez artikula.",
   bank=["all", "—", "the", "a"])
gp(T, L, 4, "You can contact us by ___ email or by ___ phone.", "— / —",
   "*by* + means of communication, no article: *by email, by phone, by post*.",
   "*by* + saziņas veids, bez artikula: *by email, by phone, by post*.",
   bank=["—", "the", "an"])
gp(T, L, 4, "Don't worry, I'll have it finished by ___ afternoon.", "the",
   "Only *by the afternoon* (*by afternoon* is not used).",
   "Tikai *by the afternoon* (*by afternoon* nelieto).",
   bank=["the", "—", "an"])
gp(T, L, 4, "My grandparents always went to church at ___ Christmas and at ___ Easter.", "— / —",
   "Holidays have no article: *at Christmas, at Easter*.",
   "Svētkiem artikula nav: *at Christmas, at Easter*.",
   bank=["—", "the", "a"])
gp(T, L, 4, "I usually go by ___ bike, but today I took ___ 7:40 train because of the rain.", "— / the",
   "*by bike*: no article. A particular train: *the 7:40 train*.",
   "*by bike*: bez artikula. Konkrēts vilciens: *the 7:40 train*.",
   bank=["—", "the", "a"])
gp(T, L, 4, "He works best in ___ morning, and he's useless after ___ lunch.", "the / —",
   "*in the morning*; meals have no article: *after lunch*.",
   "*in the morning*; ēdienreizēm artikula nav: *after lunch*.",
   bank=["the", "—", "a"])

# ── drag: word order (3) ──
od(T, L, 3, ORD, "we usually go to the airport by taxi",
   "*by taxi*: no article.",
   "*by taxi*: bez artikula.",
   also=["we usually go by taxi to the airport", "usually we go to the airport by taxi", "usually we go by taxi to the airport"])
od(T, L, 3, ORD, "i'll see you again in the new year",
   "*in the New Year* = early next year.",
   "*in the New Year* = nākamā gada sākumā.",
   also=["in the new year i'll see you again"])
od(T, L, 3, ORD, "it was a summer we'll never forget",
   "*It was a* + noun + description = special compared with others.",
   "*It was a* + lietvārds + apraksts = īpašs salīdzinājumā ar citiem.")

# ── drag: matching (1) ──
mt(T, L, 3, "Match each sentence with its meaning.",
   [("I'll see you on Saturday.", "this coming Saturday"), ("We met on a Saturday.", "a Saturday, which one doesn't matter"),
    ("They came on the Saturday after the party.", "a particular Saturday, named in the sentence")],
   "*on Saturday* = next or last; *a Saturday* = we don't know which; *the Saturday after …* = a particular one.",
   "*on Saturday* = nākamā vai pagājušā; *a Saturday* = nezinām, kura; *the Saturday after …* = konkrēta.")

save("c1-art-time-1.csv")
