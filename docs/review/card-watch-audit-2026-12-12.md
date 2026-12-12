# Kartīšu "Watch out" piezīmju audits (2026-12-12)

Avoti: `app/authoring/cards2*.py` (CARDS2, en daļa), 148 watch piezīmes, `/tmp/grammar-map/items.json` (4548 uzdevumi).
Metode: katru piezīmi salīdzināju ar kartītes choice/mistakes/uses tekstu. Uzdevumus skaitīju ar regex pa q/correct/answers/sentence tēmā (skill vai moved_from). Skaitļi ir aptuveni (±1–2), piemēri pārbaudīti ar roku.

Ieteikums: **A** = pievienot esošajai kartītei kā "uses" bloku (+ mistakes rindu); **B** = atsevišķa maza tēma ar savu kartīti.

## 1. SUBTOPIC — piezīme ievieš jaunu formu, ko kartīte nemāca

| # | Tēma | Apakštēma | Uzd. | Līmenis | Ieteikums |
|---|---|---|---|---|---|
| 1 | used_to | *no longer / any more / any longer* (ne *no more*) | ~20 | A2.2 | **A**: uses bloks "Situācija beigusies" + mistakes `I no more smoke → I no longer smoke`. Kartītē *any more* ir tikai signālvārdos. |
| 2 | present_continuous | *always / constantly* + -ing = kaitinājums | 16 | B1.2 | **A**: uses bloks + mistakes `He always loses → He's always losing` (sūdzības nozīmē). |
| 3 | agreement | *each / every / each of / all day / whole life* | 16 | A2.2, B1.2 | **B**: maza tēma "each, every, all, whole" (B1.1–B1.2). Kartīte māca tikai *every* + verb-s; pārējais ir kvantoru tēma. Esošie 16 uzdevumi jāpārvieto (moved_from=agreement), +4–6 jauni A2.2 līmenī. |
| 4 | comparison | apstākļa vārdu pakāpes (*more slowly, faster, better, worse*) | ~11 | A2.1–B1.2 | **A**: uses bloks "Adverbs" + mistakes `more fast → faster`. Kartītē tikai īpašības vārdi. |
| 5 | used_to | *would* + verbs pagātnes ieradumiem (ne stāvokļiem) | ~9 | A2.2, B1.2 | **A**: uses bloks + mistakes `I would have a dog → I used to have a dog`. |
| 6 | modal_verbs | *will have to / might have to* (nav *will must*) | 9 | B1.1 | **A**: uses bloks "have to citos laikos" + mistakes rinda. |
| 7 | verb_patterns | *go shopping / go for a walk / go to the gym / go home* | 8 | A2.2 | **A**: uses bloks. |
| 8 | prep_time_place | kustības prievārdi (*along, across, through, past, into*), *get to*, *go home* | 7 | A2.2 | **B**: atsevišķa tēma "Prepositions of movement" — kartīte ir par laiku/vietu, kustība nav mācīta. Pārvietot 7 esošos + ~6 jauni (A2.1–A2.2), kopā ≥12. |
| 9 | past_continuous | *was / were going to* = plāns pagātnē | 6 | B1.2 | **A**: uses bloks (ar *but*-turpinājumu). Alternatīva: pārvietot uz future tēmu. |
| 10 | future | *won't / wouldn't* = atsakās | 6 | B1.2 | **A**: uses bloks. |
| 11 | adverbs | *hardly, lately* (≠ *hard, late*) | 6 | B1.1 | **A**: uses bloks + mistakes `I can hard hear → hardly`. |
| 12 | quantity | *advice, luggage, information*: nav daudzskaitļa, *a piece of* | 6 | A2.2 | **A**: uses bloks + mistakes `an advice → some advice / a piece of advice`. |
| 13 | cond_first | *if* (varbūt) vs *when* (noteikti notiks) | 5 | B1.1 | **A**: uses bloks — ir "Write *if* or *when*" uzdevumi, bet kartīte to nemāca. |
| 14 | question_tags | *nothing → it*, *nobody/everybody → they* | 5 | B1.1, B1.2 | **A**: uses bloks (vai rinda choice tabulā). |
| 15 | verb_patterns | *let / make* + cilvēks + pamatforma | 5 | A2.2, B1.1 | **A**: uses bloks + mistakes `made me to laugh → made me laugh`. |
| 16 | future | *be about to* = tūlīt | 4 | B1.2 | **A**: uses bloks + mistakes `I'm about going → I'm about to go`. |
| 17 | more_modals | *needn't have* + 3. forma | 3 | B1.2 | **A**: uses bloks blakus *should have* (pretstats *didn't need to*). |
| 18 | adv_past | *I wish* + past perfect | 3 | C1 | **A**: uses bloks. |
| 19 | two_objects | *lend* vs *borrow* | 3 | B1.1 | **A**: tikai mistakes rinda (`borrow me → lend me`). |
| 20 | prep_time_place | *by car / on foot* (bez *my/the*) | 2 | A2.2 | **A**: rinda choice tabulā + mistakes `by my car`. |
| 21 | irregular_plurals | *a pair of jeans* | 2 | A2.2 | **A**: rinda uses blokā par *jeans/trousers*. |
| 22 | articles | *What a …!* | 2 | B1.2 | **A**: viens piemērs uses blokā. |
| 23 | verb_patterns | *look forward to* + -ing | 2 | B1.1 | **A**: mistakes rinda `to see → to seeing`. |
| 24 | indefinite_pronouns | *their* pēc *somebody/everybody* | 2 | B1.1 | **A**: viens piemērs. |
| 25 | adv_present | *appear / expect* maina nozīmi continuous formā | 2 | C1 | **A**: uses bloks. |
| 26 | adv_art_time | *in the New Year* / *at New Year* | 2 | C1 | **A**: rinda choice tabulā. |
| 27 | comparison | *the same as / different from* | 1 | A2.2 | **A** vai saīsināt piezīmi. |
| 28 | agreement | *people, police, children* = daudzskaitlis | 1 | A2.2 | **A** (viena rinda) vai atstāt. |
| 29 | quantity | *any* = vienalga kurš | 1 | B1.1 | Māca indefinite_pronouns kartīte; atstāt piezīmi, uzdevumu var pārvietot. |
| 30 | adv_subj | *so be it, be that as it may, come what may* | 1 | C1 | **A** (fiksētās frāzes bloks) vai saīsināt. |
| 31 | adv_part | *judging by* u.c. komentāra frāzes | 1 | C1 | **A** (viens piemērs). |

### SUBTOPIC ar 0 uzdevumiem (piezīme var palikt vai jāsaīsina)
- comparison: *the sooner, the better*; *fun → more fun*
- future: *I don't think I'll…*
- adj_ed_ing: *annoyed with / about*
- indefinite_pronouns: *every one* (divi vārdi)
- dep_prepositions: *think about / think of*
- past_perfect: *'d* = had / would
- adv_will: *if you'll…* (pieklājīgi); *I'd say*
- adv_can: *could hardly hear*
- adv_order: *There goes…, Down came…*
- adv_art_gen: *space* bez artikula
- agreement: *news is* (arī irregular_plurals/quantity piezīmēs)
- prep_time_place: *at home / in the house*; *at / on the weekend* (1 uzd. c-0538)
- present_simple: *Who lives here?* (0 tīru uzd.; to māca subject_object_q)
- present_perfect: present perfect continuous (tikai kā alternatīva atbilde c-0088, c-2007)

### Piemēri (līdz 5 uzd. ID)
- used_to / no longer: c-2998 "I ___ eat meat.", c-2999 "She doesn't work here ___.", c-3000, c-3001, c-3003 "The bank ___ open on Saturdays."
- present_continuous / always: c-3199, c-3200, c-3201, c-3203 "My teenage sons ___ always leaving…", c-3206 "Complain with *always*…"
- agreement / each-whole: c-3275 "each ___ a certificate", c-3276 "my whole life", c-3277 "all day", c-3278 "Each of the flats…", c-3280 "in ___ hand"
- comparison / adverbs: c-2864 "Please drive ___.", c-2867 "plays the guitar ___ than…", c-2558, c-2576, c-2603
- used_to / would: c-0961, c-3230, c-3231, c-3234, c-3237 "my grandmother ___ jam"
- modal_verbs / will have to: c-3174, c-3179, c-3184, c-3198 "Say it another way with *might*…", c-3545 "Next week I ___ get up at five."
- verb_patterns / go + -ing: c-3077, c-3085 "with *for*: Let's go swimming", c-3086 "with *shopping*", c-3088, c-3089
- prep_time_place / movement: c-2848 "___ the office", c-2850 "Walk ___ the bank", c-2851, c-2852 "swam ___ the river", c-2853 "___ the open window"
- past_continuous / was going to: pac-B12-2a-r3, pac-B12-5a-r2, c-1961, c-1984, c-1985
- future / won't: c-3325 "my bike lock ___", c-3326, c-3327, c-3336, c-3340
- adverbs / hardly: c-1552, c-1569, c-1580 "Rewrite with hardly", c-1581 "I can hard hear you", c-3674
- quantity / advice: c-2839, c-2840, c-2842 "My ___ ___ still at the airport", c-2844, c-2845
- cond_first / if-when: c-3105, c-3107, c-3109, c-3110, c-3111 ("Write/Join with *if* or *when*")
- question_tags: c-1152, c-1162, c-1164 "Everyone enjoyed the film, ___?", c-1167, c-1172
- verb_patterns / let-make: c-3136, c-3683 "The film made me ___."
- future / about to: fu-B12-1a-r2, fu-B12-2a, fu-B12-3b-r3, c-2762
- more_modals / needn't have: c-1292, c-1316, c-1318
- adv_past / I wish: c-2402, c-2406, c-2407
- two_objects: c-1421, c-1430, c-1445
- pārējie: c-2894, c-2899 (by car); c-2912, c-2914 (pair); c-0988, c-3914 (What a); c-1258, c-3682 (look forward); c-1633, c-1643 (their); c-2448, c-2449 (appear/expect); c-2275, c-2290 (New Year); c-2575; c-3579; c-3163; c-2457; c-2394

## 2. OK — atgādinājums par to, kas kartītē jau ir

- present_simple: spelling *-es/-ies* trešajā personā; state verbs stay simple; habit vs now
- present_perfect: been vs gone; already/yet vieta; for/since; How long
- prep_time_place: in the morning / on Monday; in a taxi / on the train; arrive in/at (kartītē *arrived in Riga*)
- agreement: there is / there are
- irregular_plurals: vowel + y → -s; information/furniture bez daudzskaitļa
- articles: the + superlative/same/first
- articles_b1: the piano, the cinema
- quantity: uncountable + singular verb; only one negative (no/any mācīts); much positive formal; a/an tikai skaitāmiem
- adverbs: fast/hard/late bez -ly
- verb_patterns: modal + base verb
- modal_verbs: Must I vs Do I have to; *May I* (kartītē ir)
- past_simple: ago after time; for/since → present perfect
- past_continuous: atkārtotas darbības → past simple
- subject_object_q: prievārds beigās; Who + singular verb
- present_continuous: think simple/continuous; permanent vs temporary
- comparison: than me
- aux_verbs: be bez did; auxiliary nes -s/past; have got (kartītē ir)
- present_simple_passive, past_simple_passive: be agrees; no passive bez objekta; active vs passive; be born
- cond_zero: if = when; zero vs first
- cond_first: no will after when/until
- present_perfect_continuous, cmp_pres, cmp_ppc, narrative_b2, cmp_ps_pc: state verbs not continuous; for/since
- past_perfect: By the time + past perfect
- cond_second: first vs second; What would you do
- cond_third: 'd = had/would; second vs third
- cond_mixed: laika vārdi nosaka formu
- cond_advanced: inversijas noliegums *Had she not*
- relative_clauses: prievārds beigās; which = viss teikums
- time_clauses: as soon as; until ≠ since (until kartītē ir)
- more_modals: should have, ne *should of*
- rep_statements: that var izlaist; rep_questions: ask + person
- ind_polite: I wonder + statement order
- ind_advanced: whether pēc prievārda; if vs whether; jautājuma zīme
- cmp_pp_ps: not recent → past simple; life up to now
- narrative: secīgas darbības past simple; have seen vs had seen
- conj_basic/linkers/clauses/b2: komati, despite/in spite of, whereas ≠ although
- have_got, have_past: īsās atbildes; did + have
- passīvi (present_continuous_, present_perfect_, future_, passive_modals): has been, ne being; will be; modal be
- causative: objekts pirms 3. formas
- adj_order: ne vairāk par trim
- so_such: such bez a/an daudzskaitlim
- unreal_time: It's time + past = tagad
- adv_present: negative continuous; usually + continuous
- adv_perfect: how many vs how long
- adv_can: can = dažreiz patiess
- adv_agree: -ing teikuma priekšmets + singular
- adv_prep: prievārds beigās, *whom* (kartītē ir)
- rep_verbs: admit + -ing / that (kartītē ir)
- active_passive: kurš dara darbību; izlaist by people
- adv_art_one: a historic; a kilo vs one kilo
- adv_art_gen: the rich + plural
- adv_art_names: tituls bez artikula
- two_objects: for = palīdzot
- dep_prepositions: arrive in/at, ne arrive to
- adj_ed_ing / indefinite_pronouns / past_perfect u.c. 0-uzdevumu piezīmes — skat. sadaļu augstāk
