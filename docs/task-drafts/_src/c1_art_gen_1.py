"""C1 articles, topic 2 of 4: The or a: the sky, a coffee (teacher, 1 December 2026). Hewings, Advanced Grammar in Use
(3rd ed.), "A / an, the and zero article 1" (unique things, a + adjective + unique noun, the whole class, definitions,
nouns both countable and uncountable) and "3" A (general and particular). Our own sentences. Options only from the card
(a, an, the, no article)."""
from lib import gp, mc, mt, od, tx, note, save, LV_BY_FILE, rows
T = "The or a: the sky, a coffee"
L = "C1"
ORD = "Put the words in order."
LV_BY_FILE["c1-art-gen-1.csv"] = set("""bites visa jokos profesija diennakts goga kopumā abiem burts cipariem diviem izruna nesakot skaitli uzsver Bites Izgudrojums Kafija Visa artikula artikulu debesu veidu gludeklis gramatikas izgudrojumu kafija kafijas likumi medus modelis nosaukums paveikusi saules gaisma tases te troksnis valsts lauki vakardienas vietas klimats visu lietu grupu zvaigzne Apraksts Jokos Profesija pulkstenis Goga glezna slavens amatu apraksts pasaka aprakstu tikai jaunu noteikta pareizi prasa amata nosaukumam Diennakts Tikai citiem gada pirmdiena transports transporta veids vilciens izgudrojums neizrunā viens tikai vienīgais veids visi visas konkrēta konkrēts vispār jēdziens tase krūze bailes grupa nemainīgs izteiciens laiks nāk īpašības vārdu var istaba telpa vieta automašīnas forma nosaka konkrētā mēness lukturis minēts pirmo reizi daudziem""".split())

# ── choose (7) ──
mc(T, L, 4, "Which sentence has a mistake?", "Since it was invented, a smartphone has completely changed the way we travel.",
   ["The internet has made remote work possible for millions.", "Fear of failure stops many people from trying.",
    "We spent the whole afternoon at the beach."],
   "About an invention or a whole class of things and what it has done: *the* + singular (*The smartphone has changed…*) or a plural (*Smartphones have changed…*), not *a*.",
   "Par izgudrojumu vai visu lietu grupu un to, ko tā paveikusi: *the* + vienskaitlis (*The smartphone has changed…*) vai daudzskaitlis (*Smartphones have changed…*), nevis *a*.")
mc(T, L, 4, "Choose the correct option: Tomatoes need plenty of ___ sun, so keep them on the balcony.", "—",
   ["the", "a"],
   "*sun* = sunshine, the idea in general: no article (*plenty of sun*). *the sun* is the star in the sky.",
   "*sun* = saules gaisma, jēdziens vispār: bez artikula (*plenty of sun*). *the sun* ir zvaigzne debesīs.")
mc(T, L, 4, "Which sentence has a mistake?", "My parents moved to a countryside after they retired.",
   ["She dreams of a job where she works four days a week.", "Would you like a tea while you wait?",
    "It was a pleasure to meet you."],
   "*the countryside* = the land outside towns, like *the beach, the seaside*: *They moved to the countryside.*",
   "*the countryside* = lauki ārpus pilsētām, tāpat kā *the beach, the seaside*: *They moved to the countryside.*")
mc(T, L, 4, "Choose the correct option: I've bought ___ excellent Spanish grammar with lots of exercises.", "an",
   ["the", "—"],
   "*grammar* (the rules) is uncountable, but *a grammar* is a book about it: *an excellent Spanish grammar*.",
   "*grammar* (likumi) ir neskaitāms, bet *a grammar* ir gramatikas grāmata: *an excellent Spanish grammar*.")
mc(T, L, 4, "Choose the correct option: Spinach is said to be full of ___ iron.", "—",
   ["an", "the"],
   "*iron* the metal (in food) is uncountable: no article. *an iron* is the thing you iron clothes with.",
   "*iron* kā metāls (pārtikā) ir neskaitāms: bez artikula. *an iron* ir gludeklis.")
mc(T, L, 4, "Which sentence has a mistake?", "Coffee keeps me awake, so I never drink the coffee after six in the evening.",
   ["The computers we ordered have finally arrived.", "Most people work better after a good night's sleep.",
    "Is there life on other planets?"],
   "Coffee in general, no article: *I never drink coffee after six.* *the coffee* = a particular coffee (*the coffee you made*).",
   "Kafija vispār, bez artikula: *I never drink coffee after six.* *the coffee* = konkrēta kafija (*the coffee you made*).")
mc(T, L, 4, "Choose the correct option: In the last fifty years, ___ mobile phone has changed how we communicate.", "the",
   ["a", "—"],
   "The whole class and what it has done: *the mobile phone has changed…* (or *mobile phones have changed…*).",
   "Visa grupa un tas, ko tā paveikusi: *the mobile phone has changed…* (vai *mobile phones have changed…*).")

# ── type one word (5) ──
gp(T, L, 3, "Write *a*, *an* or *the*: Rents are rising all over ___ country, not only in the capital.", "the",
   "*the country* = the country we live in, the only one meant here.",
   "*the country* = valsts, kurā dzīvojam, vienīgā, kas te domāta.")
gp(T, L, 4, "Write *a*, *an* or *the*: He's always had ___ fear of deep water.", "a",
   "*fear* in general has no article (*shake with fear*); a particular fear of something is countable: *a fear of deep water*.",
   "*fear* vispār ir bez artikula (*shake with fear*); konkrētas bailes no kaut kā ir skaitāmas: *a fear of deep water*.")
gp(T, L, 4, "Write *a*, *an* or *the*: Some say ___ internet has changed us more than ___ wheel did.", "the / the",
   "*the internet* is the only one; *the wheel* = the invention as a whole.",
   "*the internet* ir tikai viens; *the wheel* = izgudrojums kopumā.")
gp(T, L, 4, "Use the word in brackets: Can we have two ___ and a slice of cake, please? (coffee)", "coffees | cups of coffee",
   "*coffee* as a drink in a cup is countable: *two coffees* (= two cups of coffee).",
   "*coffee* kā dzēriens tasē ir skaitāms: *two coffees* (= divas tases kafijas).")
gp(T, L, 4, "Write *a*, *an* or *the*: She's got ___ excellent knowledge of local history.", "an",
   "*knowledge* is uncountable, but *a good / an excellent knowledge of* something is a fixed pattern.",
   "*knowledge* ir neskaitāms, bet *a good / an excellent knowledge of* ir nemainīgs modelis.")

# ── type the sentence (3) ──
tx(T, L, 4, "Correct the sentence: A bicycle was invented in the 19th century.",
   "The bicycle was invented in the 19th century. | The bicycle was invented in the nineteenth century. | Bicycles were invented in the 19th century. | Bicycles were invented in the nineteenth century.",
   "An invention as a whole: *the* + singular: *The bicycle was invented…*",
   "Izgudrojums kopumā: *the* + vienskaitlis: *The bicycle was invented…*")
tx(T, L, 4, "Correct the sentence: The life is too short to drink bad coffee.",
   "Life is too short to drink bad coffee. | Life's too short to drink bad coffee.",
   "*life* in general has no article: *Life is too short.*",
   "*life* vispār ir bez artikula: *Life is too short.*")
tx(T, L, 4, "Correct the sentence: Experience I had in Japan changed my life.",
   "The experience I had in Japan changed my life. | An experience I had in Japan changed my life. | The experience that I had in Japan changed my life. | An experience that I had in Japan changed my life.",
   "One particular event is countable and needs an article: *The experience I had in Japan…* (*An experience* = one of several).",
   "Viens konkrēts notikums ir skaitāms, un vajag artikulu: *The experience I had in Japan…* (*An experience* = viens no vairākiem).")
note("An experience I had in Japan changed my life. :: Also correct: one of several experiences there. :: Arī pareizi: viens no vairākiem piedzīvojumiem.")

# ── drag: word cards (8) ──
gp(T, L, 3, "We lay on the grass and looked up at ___ sky. It was ___ perfect, cloudless one.", "the / a",
   "*the sky* is the only one; *a perfect, cloudless one* describes one kind of sky.",
   "*the sky* ir tikai viens; *a perfect, cloudless one* apraksta vienu debesu veidu.",
   bank=["the", "a", "—", "an"])
gp(T, L, 4, "Historians say ___ printing press changed ___ world more than any other invention.", "the / the",
   "The invention as a whole: *the printing press*; *the world* is the only one.",
   "Izgudrojums kopumā: *the printing press*; *the world* ir tikai viena.",
   bank=["the", "a", "—"])
gp(T, L, 4, "I love ___ jazz, but ___ jazz they played last night was awful.", "— / the",
   "Jazz in general: no article. The particular jazz of last night: *the jazz they played*.",
   "Džezs vispār: bez artikula. Konkrētais vakardienas džezs: *the jazz they played*.",
   bank=["—", "the", "a"])
gp(T, L, 4, "Our neighbours keep ___ bees, and ___ honey they make is delicious.", "— / the",
   "Bees in general: no article. The particular honey: *the honey they make*.",
   "Bites vispār: bez artikula. Konkrētais medus: *the honey they make*.",
   bank=["—", "the", "a"])
gp(T, L, 4, "She shook with ___ fear when she saw the spider in the bath.", "—",
   "*shake with fear*: fear in general, no article. A particular fear of something is countable: *a fear of spiders*.",
   "*shake with fear*: bailes vispār, bez artikula. Konkrētas bailes no kaut kā ir skaitāmas: *a fear of spiders*.",
   bank=["—", "a", "the"])
gp(T, L, 4, "A fact from physics: ___ sound travels faster through water than through air.", "—",
   "*sound* in general (the physical idea) has no article. *a sound* = one noise.",
   "*sound* vispār (fizikāls jēdziens) ir bez artikula. *a sound* = viens troksnis.",
   bank=["—", "the", "a"])
gp(T, L, 4, "We need to protect ___ environment, or ___ human race won't survive.", "the / the",
   "Things there is only one of: *the environment, the human race*.",
   "Lietas, kas ir tikai vienas: *the environment, the human race*.",
   bank=["the", "an", "a", "—"])
gp(T, L, 4, "Here ___ climate is mild, but ___ climate change is already affecting it.", "the / —",
   "*the climate here* = the climate of this place. *climate change* is a name for the idea: no article.",
   "*the climate here* = šīs vietas klimats. *climate change* ir jēdziena nosaukums: bez artikula.",
   bank=["the", "—", "a"])

# ── drag: word cards in place of the word order (3): the article is chosen, not given on a card (teacher's tester, 3 December) ──
gp(T, L, 3, "What are your plans for ___ future?", "the",
   "*plans for the future* is a fixed phrase: *the future* = the time that is coming. With an adjective it can take *a*: *a brighter future*.",
   "*plans for the future* ir nemainīgs izteiciens: *the future* = laiks, kas nāk. Ar īpašības vārdu var būt *a*: *a brighter future*.",
   bank=["the", "a", "—"])
rows[-1].append("what are your plans for the future")
gp(T, L, 4, "Is there ___ room for one more person in your car?", "—",
   "*room* = space is uncountable: no article (*Is there room for one more?*). *a room* is a part of a building.",
   "*room* = vieta, telpa vispār, ir neskaitāms: bez artikula (*Is there room for one more?*). *a room* ir istaba.",
   bank=["—", "a", "the"])
rows[-1].append("would you like a coffee before we start")
gp(T, L, 4, "___ moon was so bright last night that we didn't need ___ torch.", "the / a",
   "*the moon* is the only one; *a torch* = one of many, mentioned for the first time.",
   "*the moon* ir tikai viens; *a torch* = viens no daudziem, minēts pirmo reizi.",
   bank=["the", "a", "—"])
rows[-1].append("the car has changed the shape of our cities")

# ── drag: matching (1) ──
mt(T, L, 3, "Match each sentence with its meaning.",
   [("I don't drink coffee.", "coffee in general"), ("Would you like a coffee?", "one cup of it"),
    ("The coffee was cold.", "the coffee we were served")],
   "*coffee* = coffee in general; *a coffee* = one cup; *the coffee* = a particular coffee.",
   "*coffee* = kafija vispār; *a coffee* = viena tase; *the coffee* = konkrēta kafija.")

save("c1-art-gen-1.csv")
