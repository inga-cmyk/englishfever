"""All rule cards after the pilot of 17 December 2026 (teacher: "pārlabo pēc šiem paraugiem"): every card gets a key line
(the one thing to remember, EN + LV), key words and endings in explanations marked with *…* (shown apart, on a pale gold
mark), Watch out points that repeat a "When we use it" block or belong to another topic removed (at most two left),
mistakes only on what the card teaches. Applied to CARDS2 after cards2_o (the pilot cards keep their own text)."""
import json
import re

KEY = {
    "present_simple": ("Habits, facts and timetables: present simple. With *he / she / it* the verb takes *-s*; questions and negatives use *do / does*.",
                       "Ieradumi, fakti un saraksti: Present Simple. Ar *he / she / it* darbības vārdam ir *-s*; jautājumos un noliegumos ir *do / does*."),
    "present_continuous": ("*am / is / are* + *-ing*: something happening now or around now, for a short time.",
                           "*am / is / are* + *-ing*: kas notiek tagad vai ap šo laiku, uz īsu brīdi."),
    "past_simple": ("A finished action at a finished time (*yesterday, last week, in 2019*). Questions and negatives: *did* + base verb.",
                    "Pabeigta darbība pabeigtā laikā (*yesterday, last week, in 2019*). Jautājumos un noliegumos: *did* + pamatforma."),
    "past_continuous": ("*was / were* + *-ing*: in the middle of an action at a moment in the past.",
                        "*was / were* + *-ing*: darbības vidū kādā brīdī pagātnē."),
    "present_perfect": ("*have / has* + 3rd form: the past matters now. Not with a finished time like *yesterday*.",
                        "*have / has* + 3. forma: pagātne, kas ir svarīga tagad. Ne ar pabeigtu laiku, piemēram, *yesterday*."),
    "present_perfect_continuous": ("*have / has been* + *-ing*: an activity that started in the past and is still going on, or has just stopped.",
                                   "*have / has been* + *-ing*: darbība, kas sākās pagātnē un turpinās joprojām vai tikko beidzās."),
    "past_perfect": ("*had* + 3rd form: the earlier of two past actions.",
                     "*had* + 3. forma: agrākā no divām darbībām pagātnē."),
    "future": ("Decided before: *going to*. Decided now, offers, promises: *will*. An arrangement with a time and place: present continuous.",
               "Izlemts iepriekš: *going to*. Izlemts tagad, piedāvājumi, solījumi: *will*. Norunāts ar laiku un vietu: Present Continuous."),
    "present_simple_passive": ("*am / is / are* + 3rd form: what happens matters more than who does it.",
                               "*am / is / are* + 3. forma: svarīgāk ir tas, kas notiek, nevis kas to dara."),
    "past_simple_passive": ("*was / were* + 3rd form: what happened matters more than who did it.",
                            "*was / were* + 3. forma: svarīgāk ir tas, kas notika, nevis kas to izdarīja."),
    "present_continuous_passive": ("*am / is / are being* + 3rd form: something is being done right now.",
                                   "*am / is / are being* + 3. forma: ar kaut ko tieši tagad kaut kas tiek darīts."),
    "present_perfect_passive": ("*has / have been* + 3rd form: something has been done, and the result matters now.",
                                "*has / have been* + 3. forma: kaut kas ir izdarīts, un rezultāts ir svarīgs tagad."),
    "future_passive": ("*will be* + 3rd form: something will be done in the future.",
                       "*will be* + 3. forma: kaut kas tiks izdarīts nākotnē."),
    "modal_verbs": ("*can, should, must* + base verb: no *to*, no *-s*. *mustn't* = not allowed; *don't have to* = not necessary.",
                    "*can, should, must* + pamatforma: bez *to*, bez *-s*. *mustn't* = aizliegts; *don't have to* = nav vajadzīgs."),
    "cond_zero": ("*If* + present, present: it is always so, every time.",
                  "*If* + tagadne, tagadne: tā ir vienmēr, katru reizi."),
    "cond_first": ("*If* + present simple, *will* + verb: a real possibility in the future. No *will* after *if*.",
                   "*If* + Present Simple, *will* + darbības vārds: reāla iespēja nākotnē. Aiz *if* nav *will*."),
    "cond_second": ("*If* + past simple, *would* + verb: unreal now, or unlikely in the future.",
                    "*If* + Past Simple, *would* + darbības vārds: nereāls tagad vai maz ticams nākotnē."),
    "cond_third": ("*If* + *had* + 3rd form, *would have* + 3rd form: the past did not happen that way.",
                   "*If* + *had* + 3. forma, *would have* + 3. forma: pagātnē tā nenotika."),
    "cond_mixed": ("Mixed times: a past *if*-part with a result now, or a present *if*-part with a result in the past.",
                   "Jaukti laiki: nosacījums pagātnē un rezultāts tagad, vai nosacījums tagad un rezultāts pagātnē."),
    "cond_advanced": ("Other ways to say *if*: *Had I known*, *but for*, *unless*, *as long as*. For regrets: *wish / if only* + past.",
                      "Citi veidi, kā pateikt *if*: *Had I known*, *but for*, *unless*, *as long as*. Nožēlai: *wish / if only* + pagātne."),
    "rep_statements": ("Reported speech: the tense usually goes one step back (*is → was, will → would*).",
                       "Netiešā runā laiks parasti pāriet vienu soli atpakaļ (*is → was, will → would*)."),
    "rep_questions": ("Reported questions: statement word order, no question mark; *if / whether* for yes / no questions.",
                      "Netiešie jautājumi: apgalvojuma vārdu secība, bez jautājuma zīmes; jā / nē jautājumiem *if / whether*."),
    "rep_verbs": ("A reporting verb says what the person meant; each verb has its own pattern (*to*, *-ing*, *that*).",
                  "Šis darbības vārds pasaka, ko cilvēks domāja; katram ir sava konstrukcija (*to*, *-ing*, *that*)."),
    "ind_polite": ("After *Could you tell me…? / Do you know…?*: statement word order (*where the station is*).",
                   "Aiz *Could you tell me…? / Do you know…?*: apgalvojuma vārdu secība (*where the station is*)."),
    "ind_advanced": ("A question inside a sentence: statement word order, or question word + *to* + verb (*what to do*).",
                     "Jautājums teikuma iekšā: apgalvojuma vārdu secība vai jautājamais vārds + *to* + darbības vārds (*what to do*)."),
    "used_to": ("*used to* + verb: true in the past, not now. *be used to* + *-ing*: it is normal for me.",
                "*used to* + darbības vārds: bija agrāk, tagad vairs nav. *be used to* + *-ing*: man tas ir ierasts."),
    "articles": ("*a / an*: one of many, or the first time. *the*: we both know which one.",
                 "*a / an*: viens no daudziem vai pirmo reizi. *the*: abi zinām, kurš tieši."),
    "quantity": ("Plural: *many, a few*; uncountable: *much, a little*. *some* in positive sentences, *any* in questions and negatives.",
                 "Daudzskaitlis: *many, a few*; nesaskaitāms: *much, a little*. *some* apgalvojumos, *any* jautājumos un noliegumos."),
    "relative_clauses": ("*who* for people, *which* for things, *that* for both, *where* for places, *whose* = it belongs to.",
                         "*who* cilvēkiem, *which* lietām, *that* abiem, *where* vietām, *whose* = kam pieder."),
    "time_clauses": ("After *when, as soon as, before, after, until* about the future: present simple, not *will*.",
                     "Aiz *when, as soon as, before, after, until*, runājot par nākotni: Present Simple, nevis *will*."),
    "question_tags": ("Positive sentence → negative tag; negative sentence → positive tag. The tag repeats the auxiliary.",
                      "Apgalvojums → noliegts jautājumiņš; noliegums → apstiprinošs. Jautājumiņš atkārto palīgdarbības vārdu."),
    "subject_object_q": ("Asking who did it (the subject): no *do / does / did*. Asking about the object: with *do / does / did*.",
                         "Jautājot, kurš to izdarīja (teikuma priekšmets): bez *do / does / did*. Jautājot par papildinātāju: ar *do / does / did*."),
    "verb_patterns": ("Some verbs take *-ing* (*enjoy reading*), some take *to* (*decide to stay*). After a preposition: always *-ing*.",
                      "Dažiem darbības vārdiem seko *-ing* (*enjoy reading*), citiem *to* (*decide to stay*). Aiz prievārda vienmēr *-ing*."),
    "more_modals": ("How sure? *must* = sure it is true; *might / may / could* = possible; *can't* = sure it is not true.",
                    "Cik droši? *must* = droši ir; *might / may / could* = iespējams; *can't* = droši nav."),
    "passive_modals": ("Modal + *be* + 3rd form: *must be done, can be bought*.",
                       "Modālais darbības vārds + *be* + 3. forma: *must be done, can be bought*."),
    "causative": ("*have / get* + thing + 3rd form: someone else does it for us.",
                  "*have / get* + lieta + 3. forma: to mūsu vietā izdara kāds cits."),
    "two_objects": ("Person first (*give me the book*), or thing first + *to / for* (*give the book to me*). With *it / them*: thing first.",
                    "Vispirms cilvēks (*give me the book*) vai vispirms lieta + *to / for* (*give the book to me*). Ar *it / them*: vispirms lieta."),
    "adj_ed_ing": ("*-ing*: it causes the feeling (*a boring film*). *-ed*: I have the feeling (*I'm bored*).",
                   "*-ing*: tas izraisa sajūtu (*a boring film*). *-ed*: man ir šī sajūta (*I'm bored*)."),
    "adj_order": ("Opinion before facts; facts in this order: size, age, shape, colour, origin, material.",
                  "Viedoklis pirms faktiem; faktu secība: izmērs, vecums, forma, krāsa, izcelsme, materiāls."),
    "adverbs": ("An adjective tells about a noun (*a quick answer*); an adverb tells about a verb (*answer quickly*). Most adverbs: adjective + *-ly*.",
                "Īpašības vārds stāsta par lietvārdu (*a quick answer*); apstākļa vārds par darbību (*answer quickly*). Parasti: īpašības vārds + *-ly*."),
    "so_such": ("*so* + adjective (*so long*); *such* + (*a*) + adjective + noun (*such a long film*).",
                "*so* + īpašības vārds (*so long*); *such* + (*a*) + īpašības vārds + lietvārds (*such a long film*)."),
    "indefinite_pronouns": ("*some-* in positive sentences, *any-* in questions and negatives, *no-* when the sentence is already negative.",
                            "*some-* apgalvojumos, *any-* jautājumos un noliegumos, *no-*, ja teikums jau ir noliegts."),
    "dep_prepositions": ("Many verbs and adjectives have their own preposition: learn them in pairs (*listen to, good at*).",
                         "Daudziem darbības un īpašības vārdiem ir savs prievārds: mācies tos pāros (*listen to, good at*)."),
    "agreement": ("One (*he / she / it*): verb + *-s*, *is, has, does*. More than one: no *-s*, *are, have, do*.",
                  "Viens (*he / she / it*): darbības vārds + *-s*, *is, has, does*. Vairāki: bez *-s*, *are, have, do*."),
    "irregular_plurals": ("Most nouns: + *-s*. Some change the word: *child → children, person → people, foot → feet*.",
                          "Lielākā daļa lietvārdu: + *-s*. Daži mainās: *child → children, person → people, foot → feet*."),
    "prep_time_place": ("Time: *at* a clock time, *on* a day, *in* a month or a year. Place: *at* a point, *on* a surface, *in* inside.",
                        "Laiks: *at* pulksteņa laiks, *on* diena, *in* mēnesis vai gads. Vieta: *at* punkts, *on* virsma, *in* iekšā."),
    "aux_verbs": ("What comes after the subject? *-ing*, an adjective or a place → *be*; a normal verb → *do / does / did*; a 3rd form → *have / has*.",
                  "Kas seko teikuma priekšmetam? *-ing*, īpašības vārds vai vieta → *be*; parasts darbības vārds → *do / does / did*; 3. forma → *have / has*."),
    "cmp_pres": ("Now, for a short time: present continuous. Usually, always, permanent: present simple.",
                 "Tagad, uz īsu laiku: Present Continuous. Parasti, vienmēr, pastāvīgi: Present Simple."),
    "have_past": ("In the past: *had*. Questions and negatives: *did* + *have*.",
                  "Pagātnē: *had*. Jautājumos un noliegumos: *did* + *have*."),
    "have_got": ("Two ways, one meaning: *Do you have…?* or *Have you got…?* Do not mix them.",
                 "Divi veidi, viena nozīme: *Do you have…?* vai *Have you got…?* Nejauc tos kopā."),
    "each_every": ("*each / every* + one thing + singular verb. *all* = the group together. *all day* = one whole day; *every day* = again and again.",
                   "*each / every* + viena lieta + vienskaitlis. *all* = visa grupa kopā. *all day* = visa diena; *every day* = katru dienu."),
    "prep_move": ("Movement: *into* (inside), *across* (to the other side), *through* (in and out again), *along*, *past*.",
                  "Kustība: *into* (iekšā), *across* (uz otru pusi), *through* (cauri), *along* (gar), *past* (garām)."),
    "there_is": ("Something exists or is somewhere: *there is* + one, *there are* + more than one.",
                 "Kaut kas ir vai atrodas kaut kur: *there is* + viens, *there are* + vairāki."),
    "too_to": ("*too* + adjective + *to*: it is not possible. Adjective + *enough* + *to*: it is possible.",
               "*too* + īpašības vārds + *to*: nav iespējams. Īpašības vārds + *enough* + *to*: ir iespējams."),
    "cmp_ppc": ("How long, the activity: *have been* + *-ing*. How much, how many, the result: *have* + 3rd form.",
                "Cik ilgi, pati darbība: *have been* + *-ing*. Cik daudz, rezultāts: *have* + 3. forma."),
    "cmp_ps_pc": ("In the middle of an action: past continuous. A complete action, or the short one that interrupts: past simple.",
                  "Darbības vidū: Past Continuous. Pabeigta darbība vai īsā darbība, kas pārtrauc: Past Simple."),
    "cmp_pp_ps": ("Connected to now, time not finished: present perfect. A finished time (*yesterday, ago, When…?*): past simple.",
                  "Saistīts ar tagadni, laiks nav beidzies: Present Perfect. Pabeigts laiks (*yesterday, ago, When…?*): Past Simple."),
    "narrative": ("In a story: past continuous for the background, past simple for the events, past perfect for what happened before.",
                  "Stāstā: Past Continuous fonam, Past Simple notikumiem, Past Perfect tam, kas notika pirms tam."),
    "narrative_b2": ("Add *had been* + *-ing* for an activity that went on up to a past moment, often with a result you can see.",
                     "Pievieno *had been* + *-ing* darbībai, kas ilga līdz brīdim pagātnē, bieži ar redzamu rezultātu."),
    "articles_b1": ("No article for things in general, meals, languages, most countries and places used for their purpose (*go to school*). *the* for a particular one.",
                    "Bez artikula: lietas vispārīgi, maltītes, valodas, lielākā daļa valstu un vietas pēc to nozīmes (*go to school*). *the*: konkrēta lieta."),
    "conj_basic": ("*and* = one more idea, *but* = contrast, *or* = choice, *so* = result, *because* = reason.",
                   "*and* = vēl viena doma, *but* = pretstats, *or* = izvēle, *so* = sekas, *because* = iemesls."),
    "conj_linkers": ("*However* starts a new sentence; *although* + subject + verb; *because of* + noun.",
                     "*However* sāk jaunu teikumu; *although* + teik. priekšmets + darbības vārds; *because of* + lietvārds."),
    "conj_clauses": ("Contrast: *although* + subject + verb, *despite* + noun. Purpose: *to* + verb, *so that* + subject + verb. Reason: *because* + subject + verb, *because of* + noun.",
                     "Pretstats: *although* + teik. priekšmets + darbības vārds, *despite* + lietvārds. Mērķis: *to* + darbības vārds, *so that* + teikums. Iemesls: *because* + teikums, *because of* + lietvārds."),
    "conj_b2": ("*whereas* compares two facts; *in case* = to be safe; *therefore / as a result* give the result; *owing to / due to* + noun give the reason.",
                "*whereas* salīdzina divus faktus; *in case* = drošības pēc; *therefore / as a result* pasaka sekas; *owing to / due to* + lietvārds pasaka iemeslu."),
    "unreal_time": ("*It's time / I'd rather* + another person + past form: the meaning is now, not the past.",
                    "*It's time / I'd rather* + cits cilvēks + pagātnes forma: nozīme ir tagad, nevis pagātnē."),
    "adv_present": ("Simple for states and for the act of saying (*I promise*); continuous for what is going on, temporary or changing.",
                    "Simple stāvokļiem un pašam teikšanas brīdim (*I promise*); Continuous tam, kas notiek, ir īslaicīgs vai mainās."),
    "adv_past": ("Past simple for the events, past continuous for the situation around them, past perfect for what came earlier.",
                 "Past Simple notikumiem, Past Continuous situācijai ap tiem, Past Perfect tam, kas bija agrāk."),
    "adv_will": ("*will / would* for typical behaviour and for refusing; *will have* + 3rd form for a confident guess; *should have* for what we expect has happened.",
                 "*will / would* raksturīgai uzvedībai un atteikumam; *will have* + 3. forma drošam minējumam; *should have* tam, kam vajadzētu būt notikušam."),
    "adv_can": ("One success in the past: *was able to / managed to*, not *could*. *may / might* for what is possible.",
                "Viens izdevies gadījums pagātnē: *was able to / managed to*, nevis *could*. *may / might* tam, kas iespējams."),
    "adv_subj": ("After *insist, demand, recommend, it is vital that*: the base form for every person (*that he be told*). For unreal situations: *were*.",
                 "Aiz *insist, demand, recommend, it is vital that*: pamatforma visām personām (*that he be told*). Nereālām situācijām: *were*."),
    "adv_agree": ("The main noun of the subject decides the verb, not the noun next to the verb.",
                  "Darbības vārdu nosaka galvenais teikuma priekšmeta lietvārds, nevis tas, kas stāv blakus darbības vārdam."),
    "adv_prep": ("Formal: preposition first (*in which*). Everyday: preposition at the end (*the friend I went with*).",
                 "Formāli: prievārds sākumā (*in which*). Ikdienā: prievārds beigās (*the friend I went with*)."),
    "adv_part": ("A participle clause makes a sentence shorter; its subject is the same as in the main clause (*Having missed the bus, we walked*).",
                 "Divdabja teiciens saīsina teikumu; tā darītājs ir tas pats, kas galvenajā teikumā (*Having missed the bus, we walked*)."),
    "adv_order": ("A negative or limiting word first (*Never, Seldom, Only after*) turns the order round: auxiliary + subject.",
                  "Ja sākumā ir noliedzošs vai ierobežojošs vārds (*Never, Seldom, Only after*), secība mainās: palīgdarbības vārds + teik. priekšmets."),
    "active_passive": ("Active: the subject does it. Passive (*be* + 3rd form): something is done to the subject.",
                       "Darāmā kārta: teikuma priekšmets dara. Ciešamā kārta (*be* + 3. forma): ar teikuma priekšmetu kaut ko izdara."),
    "adv_art_one": ("*a / an* goes by the sound, not the letter (*a university, an hour*). *one* only to stress the number.",
                    "*a / an* izvēlas pēc skaņas, nevis burta (*a university, an hour*). *one* tikai, lai uzsvērtu skaitu."),
    "adv_art_gen": ("No article for things in general (*Money*); *the* for the only one or one we know; *a / an* for one kind or one portion (*a coffee*).",
                    "Bez artikula lietām vispārīgi (*Money*); *the* vienīgajai vai zināmai lietai; *a / an* vienam veidam vai vienai porcijai (*a coffee*)."),
    "adv_art_names": ("Names usually have no article; *the* and *a* add a meaning: *the Parkers* (the family), *a Ms Grant* (someone we don't know).",
                      "Vārdiem parasti nav artikula; *the* un *a* pievieno nozīmi: *the Parkers* (ģimene), *a Ms Grant* (kāds, ko nepazīstam)."),
    "adv_art_time": ("Days, months, *by bus*: no article. *the* when we say which one (*the summer of 2018*); *a* for one of many (*a Friday*).",
                     "Dienas, mēneši, *by bus*: bez artikula. *the*, ja pasakām, kurš tieši (*the summer of 2018*); *a* vienam no daudziem (*a Friday*)."),
}

# Watch out / mistakes / uses to drop (indexes, the same in EN and LV): they repeat a uses block or belong to another topic.
DROP = {
    "present_simple": {"watch": [2, 3]},          # Who-questions: subject_object_q; habit vs now: cmp_pres
    "present_continuous": {"watch": [1, 2]},      # always + -ing: a uses block; permanent vs temporary: cmp_pres
    "past_continuous": {"watch": [1]},            # was going to: a uses block
    "present_perfect": {"watch": [1, 3, 4]},      # how long: the uses chips; continuous: its own topic
    "future": {"watch": [0, 1]},                  # won't, about to: uses blocks
    "modal_verbs": {"watch": [1]},                # will have to: a uses block
    "cond_first": {"watch": [0]},                 # if or when: a uses block
    "ind_advanced": {"watch": [2]},
    "used_to": {"watch": [0]},                    # would: a uses block
    "articles": {"watch": [0]},                   # What a: a uses block
    "quantity": {"watch": [0, 1, 4, 5]},          # advice: a uses block
    "question_tags": {"watch": [0]},              # nothing / nobody: a uses block
    "verb_patterns": {"watch": [0, 2, 3]},        # let/make, go -ing, look forward: uses blocks
    "more_modals": {"watch": [0]},                # needn't have: a uses block
    "two_objects": {"mistakes": [4]},             # lend / borrow: kept in Watch out only
    "adverbs": {"watch": [1]},                    # hardly / lately: a uses block
    "indefinite_pronouns": {"watch": [0]},        # their: a uses block
    "agreement": {"watch": [0, 3]},               # people / police: a uses block; each / every: each_every
    "irregular_plurals": {"watch": [2]},          # jeans: a uses block
    "prep_time_place": {"watch": [1, 2, 3, 4, 6], "mistakes": [3]},  # weekend, home, car, arrive, movement: uses block and prep_move
    "aux_verbs": {"watch": [2]},                  # have got: a uses block
    "unreal_time": {"watch": [0]},                # the key line says it
    "adv_present": {"watch": [1]},                # appear / expect: a uses block
    "adv_subj": {"watch": [0]},                   # set phrases: a uses block
}

# Key words in explanations (use titles, table descriptions, notes, Watch out) that were plain text: marked *…*.
KW = {
    "future": ["won't", "Won't", "About to", "about to"],
    "cond_first": ["If", "when"],
    "cond_second": ["If I were you"],
    "articles": ["What a"],
    "verb_patterns": ["Go shopping", "go for a walk", "Let", "make", "Look forward to"],
    "more_modals": ["Needn't have"],
    "adverbs": ["Hardly", "lately", "hard", "late"],
    "indefinite_pronouns": ["Somebody", "their"],
    "agreement": ["People, police, children"],
    "prep_time_place": ["By car", "on foot"],
    "have_got": ["has, does", "only have"],
    "each_every": ["Each", "every", "All day", "every day", "Whole"],
    "prep_move": ["Arrive", "get to", "go home"],
    "there_is": ["There or it"],
    "too_to": ["Too or very, quite"],
    "conj_basic": ["so", "but", "because"],
    "conj_linkers": ["However", "although", "but", "because of", "because"],
    "conj_clauses": ["Even though", "although", "So that", "can / could / would"],
    "conj_b2": ["In case"],
    "unreal_time": ["It's time", "I'd rather"],
    "cmp_pres": ["Now or usually"],
    "present_perfect_continuous": ["How long", "How much / how many"],
}

# Key words in the row labels of a table (only there: in other text these words are ordinary English).
LKW = {
    "each_every": ["each / every", "all", "every day", "all day / the whole day"],
    "there_is": ["there is", "there are", "there was / there were"],
    "too_to": ["too", "to", "enough", "for me / for us"],
    "prep_move": ["to", "into / out of", "across", "through", "along", "past", "up / down"],
    "should_have": ["should have", "shouldn't have", "could have"],
    "cond_advanced": ["But for", "unless, as long as", "wish, if only"],
    "conj_basic": ["and", "but", "or", "so", "because"],
    "so_such": ["so", "such", "so much, so many", "so / such … that"],
    "unreal_time": ["It's time", "I'd rather"],
    "rep_verbs": ["that", "to", "-ing"],
    "causative": ["have", "get"],
    "ind_advanced": ["to", "whether", "-ever"],
    "adv_agree": ["the number of / a number of", "each of / neither of", "either … or"],
}

WATCH_SET = {   # a Watch out point that had no explanation
    "articles_b1": (["*the* with musical instruments and with *the cinema, the theatre*: *She plays [[the]] piano. We went to [[the]] cinema.*"],
                    ["*the* ar mūzikas instrumentiem un ar *the cinema, the theatre*: *She plays [[the]] piano. We went to [[the]] cinema.*"]),
}

_MARKED = re.compile(r"(\*\*.*?\*\*|\*[^*]*\*)")


def mark(text, words):
    """Wrap plain (not yet marked) whole-word occurrences of the key words in *…*; longest first."""
    if not words or not text: return text
    pat = re.compile(r"(?<![\w'*-])(" + "|".join(re.escape(w) for w in sorted(words, key=len, reverse=True)) + r")(?![\w'*])")
    return "".join(p if _MARKED.fullmatch(p) else pat.sub(r"*\1*", p) for p in _MARKED.split(text))


def _mark_cell(cell, words):
    segs = []
    for seg in cell.split(" ;; "):
        i = seg.find("|| ")
        segs.append(mark(seg, words) if i < 0 else mark(seg[:i], words) + seg[i:])
    return " ;; ".join(segs)


def _transpose_one_row(card, lang):
    """A table with one row and a column per word (relative clauses): on a phone it became five boxes with one label each.
    Now one row per word: the word, what it is for, the example."""
    c = card["choice"]
    head = c["rows"][0][0]
    rows = []
    for col, cell in zip(c["cols"], c["rows"][0][1:]):
        d, _, ex = cell.partition("|| ")
        rows.append(["*" + col + "*", d.strip(), ex.strip()])
    c["cols"] = [head, "Example" if lang == "en" else "Piemērs"]
    c["rows"] = rows


TERMS = {"noun", "lietvārds", "Present Simple", "present simple", "choice", "different", "iemesls", "izvēle", "līdzīga", "pretēja",
         "reason", "result", "rezultāts", "similar", "no comma after it", "bez komata aiz tā", "before the main verb", "pirms galvenā darbības vārda"}


def _bold_to_kw(obj):
    """**English key word** (bold only) becomes *key word* (marked like every other key word); grammar terms stay bold."""
    if isinstance(obj, str): return re.sub(r"\*\*(.*?)\*\*", lambda m: m.group(0) if m.group(1) in TERMS else "*" + m.group(1) + "*", obj)
    if isinstance(obj, list): return [_bold_to_kw(x) for x in obj]
    if isinstance(obj, dict): return {k: (_bold_to_kw(v) if k != "ex" else v) for k, v in obj.items()}
    return obj


def merge(cards2):
    for sid in ("time_clauses", "conj_basic", "conj_linkers", "conj_clauses", "conj_b2"):
        for lang in ("en", "lv"):
            if cards2.get(sid, {}).get(lang): cards2[sid][lang] = _bold_to_kw(cards2[sid][lang])
    for sid in sorted(set(KEY) | set(LKW)):
        if sid not in cards2: continue
        ken, klv = KEY.get(sid, (None, None))
        for lang, key in (("en", ken), ("lv", klv)):
            card = cards2[sid].get(lang)
            if not card: continue
            if key: card["key"] = key
            for part, idx in DROP.get(sid, {}).items():
                if card.get(part): card[part] = [x for i, x in enumerate(card[part]) if i not in idx]
            if sid in WATCH_SET: card["watch"] = WATCH_SET[sid][0 if lang == "en" else 1]
            lw = LKW.get(sid)
            if lw and card.get("choice"): card["choice"]["rows"] = [[mark(r[0], lw)] + r[1:] for r in card["choice"]["rows"]]
            words = KW.get(sid)
            if words:
                for u in card.get("uses", []): u["t"] = mark(u["t"], words)
                for k in ("choice", "table"):
                    t = card.get(k)
                    if not t: continue
                    if k == "choice": t["rows"] = [[r[0]] + [_mark_cell(c, words) for c in r[1:]] for r in t["rows"]]
                    for n in ("note", "short"):
                        if t.get(n): t[n] = mark(t[n], words)
                if card.get("watch"): card["watch"] = [mark(w, words) for w in card["watch"]]
    # the aux_verbs note said the same as the new key line
    for lang in ("en", "lv"):
        c = cards2.get("aux_verbs", {}).get(lang, {}).get("choice")
        if c: c.pop("note", None)
        rc = cards2.get("relative_clauses", {}).get(lang)
        if rc and rc.get("choice") and len(rc["choice"]["rows"]) == 1: _transpose_one_row(rc, lang)
        # the right sentence showed "bought" in colour, but the mistake is the extra "it"
        for m in (rc or {}).get("mistakes", []):
            if m[1] == "The book that I [[bought]] is great.": m[1] = "The book that I bought is great."


# Pilot 2 (teacher, 17 December 09:00): nothing important under the table: questions, negatives, he / she / it and the past
# go into the table itself; related topics (easier, next) as links that open their cards.
MODAL_ROWS = {
    "en": [["Meaning",
            "ability || *She [[can]] swim.* ;; permission || *[[Can]] I sit here?*",
            "advice || *You [[should]] see a doctor.* ;; asking for advice || *[[Should]] I call her?*",
            "it is necessary || *You [[must]] wear a seat belt.* ;; a rule or a duty || *She [[has to]] wear a uniform.* ;; a question || *[[Do]] you [[have to]] wear one?*"],
           ["Negative",
            "|| *She [[can't]] swim.*",
            "|| *You [[shouldn't]] eat so late.*",
            "not allowed || *You [[mustn't]] park here.* ;; not necessary || *You [[don't have to]] pay.*"],
           ["Past",
            "|| *I [[could]] swim when I was five.*",
            "|| *You [[should have]] called.*",
            "|| *We [[had to]] wait an hour.* ;; || *I [[didn't have to]] pay.*"]],
    "lv": [["Nozīme",
            "spēja || *She [[can]] swim.* ;; atļauja || *[[Can]] I sit here?*",
            "padoms || *You [[should]] see a doctor.* ;; padoma jautājums || *[[Should]] I call her?*",
            "nepieciešams || *You [[must]] wear a seat belt.* ;; noteikums vai pienākums || *She [[has to]] wear a uniform.* ;; jautājums || *[[Do]] you [[have to]] wear one?*"],
           ["Noliegums",
            "|| *She [[can't]] swim.*",
            "|| *You [[shouldn't]] eat so late.*",
            "nedrīkst || *You [[mustn't]] park here.* ;; nav vajadzīgs || *You [[don't have to]] pay.*"],
           ["Pagātne",
            "|| *I [[could]] swim when I was five.*",
            "|| *You [[should have]] called.*",
            "|| *We [[had to]] wait an hour.* ;; || *I [[didn't have to]] pay.*"]],
}
REL = {   # topic: [(topic id, "easier" | "next")]
    "modal_verbs": [("present_simple", "easier"), ("more_modals", "next"), ("should_have", "next")],
}


def merge_pilot2(cards2):
    for lang in ("en", "lv"):
        c = cards2["modal_verbs"][lang]
        c["choice"]["rows"] = MODAL_ROWS[lang]
        c["choice"].pop("note", None)
        c["uses"] = [u for u in c["uses"] if "could* and *had to" not in u["t"] and "could* un *had to" not in u["t"]]   # the past is in the table now
    for sid, rel in REL.items():
        for lang in ("en", "lv"):
            if cards2.get(sid, {}).get(lang): cards2[sid][lang]["rel"] = [{"id": i, "k": k} for i, k in rel]
