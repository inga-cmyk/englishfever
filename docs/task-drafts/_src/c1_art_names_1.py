"""C1 articles, topic 3 of 4: Articles with people and names (teacher, 1 December 2026). Hewings, Advanced Grammar in Use
(3rd ed.), "A / an, the and zero article 2": jobs and unique positions, names with the (two people, the famous one, a
description, a family), a + name (someone unknown, like a famous person, a product or a work), this in stories, the with
superlatives. Our own sentences; English names only (no Latvian surnames). Options only from the card."""
from lib import gp, mc, mt, od, tx, note, save, LV_BY_FILE
T = "Articles with people and names"
L = "C1"
ORD = "Put the words in order."
LV_BY_FILE["c1-art-names-1.csv"] = set("""bites visa jokos profesija diennakts goga kopumā abiem burts cipariem diviem izruna nesakot skaitli uzsver Bites Izgudrojums Kafija Visa artikula artikulu debesu veidu gludeklis gramatikas izgudrojumu kafija kafijas likumi medus modelis nosaukums paveikusi saules gaisma tases te troksnis valsts lauki vakardienas vietas klimats visu lietu grupu zvaigzne Apraksts Jokos Profesija pulkstenis Goga glezna slavens amatu apraksts pasaka aprakstu tikai jaunu noteikta pareizi prasa amata nosaukumam Diennakts Tikai citiem gada pirmdiena transports transporta veids vilciens izgudrojums neizrunā viens vienīgais amats amatā kāds kāda ģimene slavenais vārds vārdu stāstā cilvēks pazīstam nepazīstam""".split())

# ── choose (7) ──
mc(T, L, 4, "Which sentence has a mistake?", "She has taken on the position of the Head of Marketing.",
   ["He was elected mayor in 2022.", "There's a Ms Patel waiting at reception.",
    "The Wilsons are coming for dinner on Friday."],
   "After *the position / post / role of*, the job title has no article: *the position of Head of Marketing*.",
   "Pēc *the position / post / role of* amata nosaukumam artikula nav: *the position of Head of Marketing*.")
mc(T, L, 4, "Choose the correct option: She's ___ project manager at a big IT firm that has about twenty of them.", "a",
   ["the", "—"],
   "One of several people with that job: *a project manager*. *the* or no article only for the one person in that position (*head of the company*).",
   "Viens no vairākiem ar šo amatu: *a project manager*. *the* vai bez artikula tikai vienīgajam šajā amatā (*head of the company*).")
mc(T, L, 4, "Choose the correct option: You met Paul McCartney? Not ___ Paul McCartney, surely?", "the",
   ["a", "this"],
   "A stressed *the* /ðiː/ before a name = the famous person with that name: *THE Paul McCartney?*",
   "Uzsvērts *the* /ðiː/ pirms vārda = slavenais cilvēks ar šo vārdu: *THE Paul McCartney?*")
mc(T, L, 4, "Which sentence has a mistake?", "Late Queen Elizabeth was on the throne for seventy years.",
   ["The Hendersons have bought the house next door.", "My neighbour has just bought a Tesla.",
    "He's no Einstein, but he works hard."],
   "With a description before a name, we use *the*: *the late Queen Elizabeth, the young actor …*",
   "Ar aprakstu pirms vārda lieto *the*: *the late Queen Elizabeth, the young actor …*")
mc(T, L, 4, "Choose the correct option: We've bought ___ second-hand Volvo, and it runs perfectly.", "a",
   ["the", "—"],
   "One product of a make: *a Volvo, a Rolex* (= a car made by Volvo).",
   "Viens kāda zīmola izstrādājums: *a Volvo, a Rolex* (= Volvo ražota mašīna).")
mc(T, L, 4, "Choose the correct option: That's not ___ Tom Baker I went to school with. He was much taller.", "the",
   ["a", "—"],
   "Two people with the same name: *the* says which one: *the Tom Baker I went to school with*.",
   "Divi cilvēki ar vienu vārdu: *the* pasaka, kurš: *the Tom Baker I went to school with*.")
mc(T, L, 4, "Which sentence has a mistake?", "She's been appointed a head of the company.",
   ["He works as a nurse at a children's hospital.", "There was a Sarah Brown in my class at school.",
    "The young actor Ben Hall has won his first award."],
   "The only person in that position: *the* or no article: *She's been appointed (the) head of the company*, not *a*.",
   "Vienīgais cilvēks šajā amatā: *the* vai bez artikula: *She's been appointed (the) head of the company*, nevis *a*.")

# ── type one word (5) ──
gp(T, L, 3, "Write *a*, *an* or *the*: There's ___ Dr Rossi on the phone. Do you know her?", "a",
   "*a* + name = someone we do not know: *There's a Dr Rossi on the phone.*",
   "*a* + vārds = kāds, ko nepazīstam: *There's a Dr Rossi on the phone.*")
gp(T, L, 3, "Write *a*, *an* or *the*: ___ Johnsons next door have three dogs and no fence.", "The",
   "A whole family: *the* + family name + *-s*: *the Johnsons*.",
   "Visa ģimene: *the* + uzvārds + *-s*: *the Johnsons*.")
gp(T, L, 4, "Write *a*, *an* or *the*: He'll never be ___ Messi, but he's the best player in our team.", "a",
   "*a* + famous name = someone with the same great qualities: *He'll never be a Messi.*",
   "*a* + slavens vārds = kāds ar tādām pašām izcilām īpašībām: *He'll never be a Messi.*")
gp(T, L, 4, "Write *a*, *an* or *the*: A man at the market sold my uncle ___ Van Gogh for 50 euros. It's obviously fake.", "a",
   "*a* + artist = one work by that artist: *a Van Gogh* (= a painting by Van Gogh).",
   "*a* + mākslinieks = viens šī mākslinieka darbs: *a Van Gogh* (= Van Goga glezna).")
gp(T, L, 3, "Write *a*, *an* or *the*: That's ___ Steve I told you about, the one who fixed my bike.", "the",
   "*the* + name says which person of that name: *the Steve I told you about*.",
   "*the* + vārds pasaka, kurš no cilvēkiem ar šo vārdu: *the Steve I told you about*.")

# ── type the sentence (3) ──
tx(T, L, 4, "Correct the sentence: My dad has just bought Ford Focus.",
   "My dad has just bought a Ford Focus. | My dad's just bought a Ford Focus.",
   "One car of a make and model: *a Ford Focus* (like *a Volvo*).",
   "Viena noteikta zīmola un modeļa mašīna: *a Ford Focus* (kā *a Volvo*).")
tx(T, L, 4, "Correct the sentence: Smiths have invited us to their wedding anniversary party.",
   "The Smiths have invited us to their wedding anniversary party.",
   "A whole family: *the Smiths*.",
   "Visa ģimene: *the Smiths*.")
tx(T, L, 4, "Correct the sentence: There's the Ms Clark at reception who says she has an appointment.",
   "There's a Ms Clark at reception who says she has an appointment. | There is a Ms Clark at reception who says she has an appointment.",
   "Someone we do not know: *a* + name: *There's a Ms Clark at reception.*",
   "Kāds, ko nepazīstam: *a* + vārds: *There's a Ms Clark at reception.*")

# ── drag: word cards (8) ──
gp(T, L, 4, "She used to be ___ nurse, and now she's ___ GP with her own practice.", "a / a",
   "A job: *a nurse*; *GP* starts with /dʒ/, so *a GP*.",
   "Profesija: *a nurse*; *GP* sākas ar /dʒ/, tāpēc *a GP*.",
   bank=["a", "an", "the"])
gp(T, L, 4, "So ___ man walks into a bar and orders a glass of milk.", "this",
   "In jokes and stories, *this* often introduces a new person: *So this man walks into a bar…* (*a man* is also correct).",
   "Jokos un stāstos *this* bieži ievieš jaunu cilvēku: *So this man walks into a bar…* (*a man* arī ir pareizi).",
   bank=["this", "the", "an"])
gp(T, L, 4, "We've got two Peter Clarks at work. I mean ___ Peter Clark in sales, not ___ one in IT.", "the / the",
   "Two people with one name: *the* + name + description says which one: *the Peter Clark in sales, the one in IT*.",
   "Divi cilvēki ar vienu vārdu: *the* + vārds + apraksts pasaka, kurš: *the Peter Clark in sales, the one in IT*.",
   bank=["the", "a", "an"])
gp(T, L, 4, "Her new film stars ___ legendary actor Michael Caine.", "the",
   "A description before a name takes *the*: *the legendary actor Michael Caine*.",
   "Apraksts pirms vārda prasa *the*: *the legendary actor Michael Caine*.",
   bank=["the", "a", "an"])
gp(T, L, 4, "He's been given ___ role of ___ team leader.", "the / —",
   "*the role of* + job title without an article: *the role of team leader*.",
   "*the role of* + amata nosaukums bez artikula: *the role of team leader*.",
   bank=["the", "—", "a"])
gp(T, L, 4, "Is that ___ Rolex? It must have cost ___ fortune.", "a / a",
   "*a Rolex* = one watch made by Rolex. *cost a fortune* = cost a lot.",
   "*a Rolex* = viens Rolex pulkstenis. *cost a fortune* = maksāt ļoti dārgi.",
   bank=["a", "an", "—"])
gp(T, L, 4, "At 34, our CEO is ___ youngest in the industry, and she's ___ economist by training.", "the / an",
   "*the* + superlative: *the youngest*. A job or training: *an economist*.",
   "*the* + pārākā pakāpe: *the youngest*. Profesija vai izglītība: *an economist*.",
   bank=["the", "an", "a"])
gp(T, L, 3, "If you want to know about the old days, ask ___ Taylors. They've lived on this street for forty years.", "the",
   "A whole family: *the Taylors*.",
   "Visa ģimene: *the Taylors*.",
   bank=["the", "a", "—"])

# ── drag: word order (3) ──
od(T, L, 3, ORD, "there's a dr lee on the phone for you",
   "*a* + name = someone we do not know: *There's a Dr Lee on the phone.*",
   "*a* + vārds = kāds, ko nepazīstam: *There's a Dr Lee on the phone.*",
   also=["there's a dr lee for you on the phone"])
od(T, L, 3, ORD, "she has been appointed head of the department",
   "The only person in a position: no article (or *the*): *appointed head of the department*.",
   "Vienīgais cilvēks amatā: bez artikula (vai *the*): *appointed head of the department*.",
   also=["she has been appointed the head of department"])
od(T, L, 3, ORD, "so this guy walks into a café with a parrot",
   "In a story, *this* introduces a new person: *So this guy walks into a café…*",
   "Stāstā *this* ievieš jaunu cilvēku: *So this guy walks into a café…*",
   also=["so this guy with a parrot walks into a café"])

# ── drag: matching (1) ──
mt(T, L, 3, "Match each sentence with its meaning.",
   [("There's a Mr Brown at the door.", "someone I don't know"), ("The Browns are here.", "Mr and Mrs Brown"),
    ("Is that the Mr Brown?", "the famous one")],
   "*a* + name: someone unknown; *the* + name + *-s*: a family; stressed *the* + name: the famous one.",
   "*a* + vārds: kāds nepazīstams; *the* + uzvārds + *-s*: ģimene; uzsvērts *the* + vārds: slavenais.")

save("c1-art-names-1.csv")
