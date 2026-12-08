"""Articles: A, an or one (B2 since 3 December; written as C1 topic 1 of 4) (teacher, 1 December 2026). Hewings, Advanced Grammar in Use (3rd ed.), unit
"A / an and one" (the teacher's pages): a / an by the first sound, also abbreviations said as letters or as a word; a / an,
not one, in quantity phrases and a ... of mine; one for only one, one ... the other / another, one day / one evening.
Our own sentences. Options only from the card (a, an, one, the other, another, of)."""
from lib import gp, mc, mt, od, tx, note, save, learning_task, LV_BY_FILE
T = "A, an or one"
L = "B1.2"   # B1 (teacher, 8 December; B2 on 3 December)
ORD = "Put the words in order."
LV_BY_FILE["c1-art-one-1.csv"] = set("""bites visa jokos profesija diennakts goga kopumā abiem burts cipariem diviem izruna nesakot skaitli uzsver Bites Izgudrojums Kafija Visa artikula artikulu debesu veidu gludeklis gramatikas izgudrojumu kafija kafijas likumi medus modelis nosaukums paveikusi saules gaisma tases te troksnis valsts lauki vakardienas vietas klimats visu lietu grupu zvaigzne Apraksts Jokos Profesija pulkstenis Goga glezna slavens amatu apraksts pasaka aprakstu tikai jaunu noteikta pareizi prasa amata nosaukumam Diennakts Tikai citiem gada pirmdiena transports transporta veids vilciens izgudrojums neizrunā tieši viens skaitu skan izrunā burtiem burtu vārdu vārds otru otrais citu
daudzumi kādu kāda nosaucot kuru reize nedēļā mēnesī cilvēkam pusstunda draugs kolēģis""".split())

# Blind round art1-1 (1 December): both readers judged most of the first draft B1 (an university, 900 euros a month,
# one ... the other, half an hour). Rewritten round 2: the C1 part of the unit is the sound of abbreviations and numbers
# (an MBA, a URL, an 8-hour shift, a UFO), one for contrast with two, and a ... of + possessive.

# ── choose (7) ──
mc(T, L, 4, "Which sentence has a mistake?", "She's on a 8-hour shift at the hospital today.",
   ["We need an HR manager as soon as possible.", "That was a unique chance, and she took it.",
    "Turn left after the bridge: it's a one-way street."],
   "*eight* starts with a vowel sound, so *an 8-hour shift*. With numbers, say the number: *an 8, an 11, an 18th-century house*.",
   "*eight* sākas ar patskaņa skaņu, tāpēc *an 8-hour shift*. Ar cipariem izšķir tas, kā skaitli izrunā: *an 8, an 11, an 18th-century house*.")
mc(T, L, 4, "Choose the correct option: They've bought ___ 18th-century farmhouse and want to restore it.", "an",
   ["a", "one"],
   "*18th* is said *eighteenth*, which starts with a vowel sound: *an 18th-century farmhouse*.",
   "*18th* izrunā *eighteenth*, kas sākas ar patskaņa skaņu: *an 18th-century farmhouse*.")
mc(T, L, 4, "Choose the correct option: He drives ___ SUV that's far too big for the city centre.", "an",
   ["a", "one"],
   "*SUV* is said letter by letter, and *S* starts with a vowel sound (/es/): *an SUV*.",
   "*SUV* izrunā pa burtiem, un *S* sākas ar patskaņa skaņu (/es/): *an SUV*.")
mc(T, L, 4, "Choose the correct option: After two hours of discussion, the board reached ___ unanimous decision.", "a",
   ["an", "one"],
   "*unanimous* starts with the sound /j/ (like *you*), so *a unanimous decision*, like *a university*.",
   "*unanimous* sākas ar skaņu /j/ (kā *you*), tāpēc *a unanimous decision*, tāpat kā *a university*.")
mc(T, L, 4, "Which sentence has a mistake?", "Could you send me an URL for the booking page?",
   ["She's an MP for a rural area in Wales.", "It took us an hour and a half to get there.",
    "He works at a NATO base in southern Italy."],
   "*URL* is said letter by letter, and *U* starts with /j/ (like *you*): *a URL*. *NATO* is said as a word: *a NATO base*.",
   "*URL* izrunā pa burtiem, un *U* sākas ar /j/ (kā *you*): *a URL*. *NATO* izrunā kā vārdu: *a NATO base*.")
mc(T, L, 3, "Choose the correct option: I ordered ___ pizza, not two! Why are there two boxes?", "one",
   ["a", "an"],
   "When we compare with two or more, *one* stresses the number: *I ordered one pizza, not two.*",
   "Ja salīdzinām ar diviem vai vairāk, *one* uzsver skaitu: *I ordered one pizza, not two.*")
mc(T, L, 4, "Which sentence has a mistake?", "Every year an European city becomes the capital of culture.",
   ["It's an honour to be here tonight.", "She was offered a one-year contract.",
    "There's a university hospital near the station."],
   "*European* starts with the sound /j/, so *a European city*. The letter does not decide; the sound does.",
   "*European* sākas ar skaņu /j/, tāpēc *a European city*. Izšķir nevis burts, bet skaņa.")

# ── type one word (5) ──
gp(T, L, 3, "Write *a* or *an*: He's ___ NHS doctor in Manchester.", "an",
   "*NHS* is said letter by letter, and *N* starts with a vowel sound (/en/): *an NHS doctor*.",
   "*NHS* izrunā pa burtiem, un *N* sākas ar patskaņa skaņu (/en/): *an NHS doctor*.")
gp(T, L, 3, "Write *a* or *an*: We were stuck in ___ 11-hour queue at the border.", "an",
   "*eleven* starts with a vowel sound: *an 11-hour queue*.",
   "*eleven* sākas ar patskaņa skaņu: *an 11-hour queue*.")
gp(T, L, 3, "Write *a* or *an*: It's only ___ one-bedroom flat, but the view is amazing.", "a",
   "*one* starts with the sound /w/: *a one-bedroom flat*.",
   "*one* sākas ar skaņu /w/: *a one-bedroom flat*.")
gp(T, L, 3, "Write *a* or *an*: She was made ___ honorary member of the sailing club.", "an",
   "The *h* in *honorary* is silent, so the word starts with a vowel sound: *an honorary member*.",
   "*honorary* h neizrunā, tāpēc vārds sākas ar patskaņa skaņu: *an honorary member*.")
gp(T, L, 3, "Write *a* or *an*: My uncle swears he saw ___ UFO over the lake last summer.", "a",
   "*UFO* is usually said letter by letter, and *U* starts with /j/: *a UFO*.",
   "*UFO* parasti izrunā pa burtiem, un *U* sākas ar /j/: *a UFO*.")

# ── type the sentence (3) ──
tx(T, L, 4, "Correct the sentence: I've booked an one-week holiday in an European city.",
   "I've booked a one-week holiday in a European city.",
   "*one* starts with /w/ and *European* with /j/: both take *a*.",
   "*one* sākas ar /w/, *European* ar /j/: abiem vajag *a*.")
tx(T, L, 4, "Correct the sentence: He's a MP and an university lecturer.",
   "He's an MP and a university lecturer. | He is an MP and a university lecturer.",
   "*MP* said as letters starts with /e/: *an MP*. *university* starts with /j/: *a university lecturer*.",
   "*MP*, izrunājot pa burtiem, sākas ar /e/: *an MP*. *university* sākas ar /j/: *a university lecturer*.")
tx(T, L, 3, "Correct the sentence: We need one week or two to decide.",
   "We need a week or two to decide. | We need one or two weeks to decide.",
   "*a week or two* = between one and two weeks: *a*, not *one* (or *one or two weeks*).",
   "*a week or two* = no vienas līdz divām nedēļām: *a*, nevis *one* (vai *one or two weeks*).")

# ── drag: word cards (7) ──
gp(T, L, 3, "It's ___ 8-hour flight, so I've downloaded ___ e-book for the trip.", "an / an",
   "*eight* and *e-book* (/iː/) both start with a vowel sound: *an 8-hour flight, an e-book*.",
   "*eight* un *e-book* (/iː/) abi sākas ar patskaņa skaņu: *an 8-hour flight, an e-book*.",
   bank=["an", "a", "—"])
gp(T, L, 4, "She's ___ MBA student at ___ university in Madrid.", "an / a",
   "*MBA* (letters) starts with /e/: *an MBA student*. *university* starts with /j/: *a university*.",
   "*MBA* (pa burtiem) sākas ar /e/: *an MBA student*. *university* sākas ar /j/: *a university*.",
   bank=["an", "a", "one"])
gp(T, L, 3, "I asked for ___ sandwich, not two, and they still charged me for ___ extra one.", "one / an",
   "*one* compares with two: *one sandwich, not two*. *extra* starts with a vowel sound: *an extra one*.",
   "*one* salīdzina ar diviem: *one sandwich, not two*. *extra* sākas ar patskaņa skaņu: *an extra one*.",
   bank=["one", "an", "a"])
gp(T, L, 4, "He was ___ FBI agent before he became ___ TV presenter.", "an / a",
   "*FBI* (letters) starts with /e/: *an FBI agent*. *TV* starts with /t/: *a TV presenter*.",
   "*FBI* (pa burtiem) sākas ar /e/: *an FBI agent*. *TV* sākas ar /t/: *a TV presenter*.",
   bank=["an", "a", "one"])
gp(T, L, 4, "The minister made ___ U-turn: it was ___ one-off decision, she said.", "a / a",
   "*U* is said /juː/ and *one* /wʌn/: both start with a consonant sound, so *a U-turn, a one-off decision*.",
   "*U* izrunā /juː/, *one* /wʌn/: abi sākas ar līdzskaņa skaņu, tāpēc *a U-turn, a one-off decision*.",
   bank=["a", "an", "one"])
gp(T, L, 4, "That painting belongs to ___ friend ___ my sister's.", "a / of",
   "*a* + noun + *of* + possessive: *a friend of my sister's* (like *a friend of mine*).",
   "*a* + lietvārds + *of* + piederība: *a friend of my sister's* (kā *a friend of mine*).",
   bank=["a", "of", "an", "the"])
gp(T, L, 4, "___ 11-year-old girl and ___ 7-year-old boy were the first to finish the race.", "An / a",
   "*eleven* and *seven*: say the number. *eleven* starts with a vowel sound (*An 11-year-old*), *seven* with /s/ (*a 7-year-old*).",
   "*eleven* un *seven*: izšķir izruna. *eleven* sākas ar patskaņa skaņu (*An 11-year-old*), *seven* ar /s/ (*a 7-year-old*).",
   bank=["An", "A", "a", "an"])

# ── drag: word order (3) ──
od(T, L, 3, ORD, "he was offered a one-year contract at an NGO",
   "*a one-year* (/w/), *an NGO* (/en/): the sound decides.",
   "*a one-year* (/w/), *an NGO* (/en/): izšķir skaņa.")
od(T, L, 3, ORD, "it was an honour to work with such a unique team",
   "*an honour* (silent *h*), *a unique team* (/j/).",
   "*an honour* (h neizrunā), *a unique team* (/j/).")
od(T, L, 3, ORD, "one evening an old friend of mine knocked on the door",
   "*one evening* = an evening, without saying which; *an old friend of mine*.",
   "*one evening* = kādā vakarā, nesakot kurā; *an old friend of mine*.",
   also=["an old friend of mine knocked on the door one evening"])

# ── drag: matching (1) ──
mt(T, L, 3, "Match each beginning with its ending.",
   [("She works as an", "HR manager in a bank."), ("He's training to be a", "UN interpreter."),
    ("We spent the night in an", "18th-century inn."), ("They've bought a", "one-bedroom flat in Riga.")],
   "The sound decides: *an HR* (/eɪtʃ/), *an 18th* (/eɪ/); *a UN* (/juː/), *a one-bedroom* (/w/).",
   "Izšķir skaņa: *an HR* (/eɪtʃ/), *an 18th* (/eɪ/); *a UN* (/juː/), *a one-bedroom* (/w/).")

save("c1-art-one-1.csv")
