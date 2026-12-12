"""Card additions from the card watch audit (teacher, 12 December): extra uses blocks and mistake rows for forms
that tasks already practise but the card did not teach. Merged into CARDS2 after all other card files."""


def U(t, s, ex):
    return {"t": t, "s": s, "ex": ex}


# topic: (mistakes rows, en uses, lv uses). Mistake rows are the same in both languages.
ADD = {
    "used_to": (
        [["I [[no more]] smoke.", "I [[no longer]] smoke. / I don't smoke [[any more]]."],
         ["When I was a child, I [[would]] have a dog.", "When I was a child, I [[used to]] have a dog."]],
        [U("It isn't true now", ["no longer", "not … any more", "not … any longer"],
           ["She [[no longer]] works here.", "She doesn't work here [[any more]]."]),
         U("Would for old habits", ["would + verb"],
           ["Every summer we [[would]] go to the sea. (an action, again and again)", "We [[used to]] live by the sea. (a state: only *used to*)"])],
        [U("Tagad vairs nav", ["no longer", "not … any more", "not … any longer"],
           ["She [[no longer]] works here.", "She doesn't work here [[any more]]."]),
         U("Would seniem ieradumiem", ["would + verb"],
           ["Every summer we [[would]] go to the sea. (darbība, atkal un atkal)", "We [[used to]] live by the sea. (stāvoklis: tikai *used to*)"])]),
    "present_continuous": (
        [["He [[always loses]] his keys! (I'm annoyed)", "He[['s always losing]] his keys!"]],
        [U("Always + -ing: it annoys me", ["always", "constantly"],
           ["You[['re always leaving]] the door open!", "She[['s constantly checking]] her phone."])],
        [U("Always + -ing: tas kaitina", ["always", "constantly"],
           ["You[['re always leaving]] the door open!", "She[['s constantly checking]] her phone."])]),
    "comparison": (
        [["Can you speak [[more slow]]?", "Can you speak [[more slowly]]?"],
         ["He runs [[more fast]] than me.", "He runs [[faster]] than me."]],
        [U("How you do something", ["more slowly", "faster", "better", "worse"],
           ["Please drive [[more slowly]].", "She sings [[better]] than her sister.", "I played [[worse]] than last week."]),
         U("The same or different", ["the same as", "different from"],
           ["My bag is [[the same as]] yours.", "This town is [[different from]] my town."])],
        [U("Kā kaut ko dara", ["more slowly", "faster", "better", "worse"],
           ["Please drive [[more slowly]].", "She sings [[better]] than her sister.", "I played [[worse]] than last week."]),
         U("Tāds pats vai citāds", ["the same as", "different from"],
           ["My bag is [[the same as]] yours.", "This town is [[different from]] my town."])]),
    "modal_verbs": (
        [["Next year I [[will must]] work on Saturdays.", "Next year I [[will have to]] work on Saturdays."]],
        [U("Have to in the future", ["will have to", "might have to"],
           ["You[['ll have to]] wait ten minutes.", "We [[might have to]] take a taxi."])],
        [U("Have to nākotnē", ["will have to", "might have to"],
           ["You[['ll have to]] wait ten minutes.", "We [[might have to]] take a taxi."])]),
    "verb_patterns": (
        [["The film [[made me to]] cry.", "The film [[made me]] cry."],
         ["I look forward [[to see]] you.", "I look forward [[to seeing]] you."]],
        [U("Go + activity", ["go shopping", "go for a walk", "go to the gym", "go home"],
           ["Let's [[go shopping]] on Saturday.", "We [[went for a walk]] after dinner."]),
         U("Let and make + person + verb", ["let me", "make him"],
           ["My parents [[let me stay]] up late.", "The film [[made me laugh]]."]),
         U("Look forward to + -ing", ["look forward to"],
           ["I'm looking forward [[to seeing]] you."])],
        [U("Go + nodarbe", ["go shopping", "go for a walk", "go to the gym", "go home"],
           ["Let's [[go shopping]] on Saturday.", "We [[went for a walk]] after dinner."]),
         U("Let un make + cilvēks + darbības vārds", ["let me", "make him"],
           ["My parents [[let me stay]] up late.", "The film [[made me laugh]]."]),
         U("Look forward to + -ing", ["look forward to"],
           ["I'm looking forward [[to seeing]] you."])]),
    "past_continuous": (
        [],
        [U("A plan in the past", ["was going to", "were going to"],
           ["I [[was going to]] call you, but I forgot.", "We [[were going to]] fly, but we took the train."])],
        [U("Plāns pagātnē", ["was going to", "were going to"],
           ["I [[was going to]] call you, but I forgot.", "We [[were going to]] fly, but we took the train."])]),
    "future": (
        [["I'm [[about going]] out.", "I'm [[about to go]] out."]],
        [U("Won't = it refuses", ["won't", "wouldn't"],
           ["The car [[won't]] start.", "He [[wouldn't]] listen to me."]),
         U("About to = very soon", ["be about to"],
           ["Hurry! The train [['s about to]] leave."])],
        [U("Won't = atsakās", ["won't", "wouldn't"],
           ["The car [[won't]] start.", "He [[wouldn't]] listen to me."]),
         U("About to = tūlīt", ["be about to"],
           ["Hurry! The train [['s about to]] leave."])]),
    "adverbs": (
        [["I can [[hard]] hear you.", "I can [[hardly]] hear you."]],
        [U("Hardly, lately: a new meaning", ["hardly", "lately"],
           ["I can [[hardly]] hear you. (almost not)", "I've been tired [[lately]]. (recently)", "She works [[hard]]. He came home [[late]]."])],
        [U("Hardly, lately: cita nozīme", ["hardly", "lately"],
           ["I can [[hardly]] hear you. (gandrīz nedzirdu)", "I've been tired [[lately]]. (pēdējā laikā)", "She works [[hard]]. He came home [[late]]."])]),
    "quantity": (
        [["Can I give you [[an advice]]?", "Can I give you [[some advice]] / [[a piece of advice]]?"]],
        [U("Advice, luggage, information", ["some advice", "a piece of"],
           ["My [[luggage is]] still at the airport.", "She gave me [[a piece of]] advice."])],
        [U("Advice, luggage, information", ["some advice", "a piece of"],
           ["My [[luggage is]] still at the airport.", "She gave me [[a piece of]] advice."])]),
    "cond_first": (
        [],
        [U("If or when?", ["if", "when"],
           ["[[If]] I see her, I'll tell her. (maybe)", "[[When]] I get home, I'll call you. (I will get home)"])],
        [U("If vai when?", ["if", "when"],
           ["[[If]] I see her, I'll tell her. (varbūt)", "[[When]] I get home, I'll call you. (noteikti būšu mājās)"])]),
    "question_tags": (
        [["Everybody came, [[didn't he]]?", "Everybody came, [[didn't they]]?"]],
        [U("Nothing, nobody, everybody", ["nothing → it", "nobody → they", "everybody → they"],
           ["Nothing happened, [[did it]]?", "Nobody called, [[did they]]?", "Everybody enjoyed it, [[didn't they]]?"])],
        [U("Nothing, nobody, everybody", ["nothing → it", "nobody → they", "everybody → they"],
           ["Nothing happened, [[did it]]?", "Nobody called, [[did they]]?", "Everybody enjoyed it, [[didn't they]]?"])]),
    "more_modals": (
        [],
        [U("Needn't have: you did it, but it wasn't needed", ["needn't have"],
           ["You [[needn't have]] brought food. We had plenty. (you brought it)", "I [[didn't need to]] cook, so I didn't. (no cooking)"])],
        [U("Needn't have: izdarīji, bet nevajadzēja", ["needn't have"],
           ["You [[needn't have]] brought food. We had plenty. (atnesi)", "I [[didn't need to]] cook, so I didn't. (negatavoju)"])]),
    "adv_past": (
        [],
        [U("I wish about the past", ["I wish + had"],
           ["I wish I [[had studied]] harder at school.", "She wishes she [[hadn't said]] that."])],
        [U("I wish par pagātni", ["I wish + had"],
           ["I wish I [[had studied]] harder at school.", "She wishes she [[hadn't said]] that."])]),
    "two_objects": (
        [["Can you [[borrow]] me your pen?", "Can you [[lend]] me your pen? / Can I [[borrow]] your pen?"]],
        [], []),
    "prep_time_place": (
        [["I go to work [[by my car]].", "I go to work [[by car]]."]],
        [U("By car, on foot", ["by car", "by bus", "on foot"],
           ["I go to work [[by bus]].", "We came [[on foot]]."])],
        [U("By car, on foot", ["by car", "by bus", "on foot"],
           ["I go to work [[by bus]].", "We came [[on foot]]."])]),
    "irregular_plurals": (
        [],
        [U("Jeans, trousers, glasses", ["a pair of"],
           ["My [[jeans are]] new.", "I bought [[a pair of]] jeans."])],
        [U("Jeans, trousers, glasses", ["a pair of"],
           ["My [[jeans are]] new.", "I bought [[a pair of]] jeans."])]),
    "articles": (
        [["What [[nice day]]!", "What [[a nice day]]!"]],
        [U("What a …!", ["what a"],
           ["[[What a]] beautiful view!", "[[What]] nice people! (more than one: no *a*)"])],
        [U("What a …!", ["what a"],
           ["[[What a]] beautiful view!", "[[What]] nice people! (daudzskaitlis: bez *a*)"])]),
    "indefinite_pronouns": (
        [],
        [U("Somebody … their", ["somebody", "everybody", "their"],
           ["Somebody left [[their]] umbrella here.", "Everybody brought [[their]] own food."])],
        [U("Somebody … their", ["somebody", "everybody", "their"],
           ["Somebody left [[their]] umbrella here.", "Everybody brought [[their]] own food."])]),
    "adv_present": (
        [],
        [U("Appear, expect: two meanings", ["appear", "expect"],
           ["He [[appears]] tired. (seems) / He[['s appearing]] in a new play. (is on stage)",
            "I [[expect]] it will rain. (think) / She[['s expecting]] a baby."])],
        [U("Appear, expect: divas nozīmes", ["appear", "expect"],
           ["He [[appears]] tired. (izskatās) / He[['s appearing]] in a new play. (spēlē izrādē)",
            "I [[expect]] it will rain. (domāju) / She[['s expecting]] a baby. (gaida bērnu)"])]),
    "agreement": (
        [["The police [[is]] here.", "The police [[are]] here."]],
        [U("People, police, children", ["people are", "the police are"],
           ["The [[people are]] friendly.", "The [[police are]] looking for him."])],
        [U("People, police, children", ["people are", "the police are"],
           ["The [[people are]] friendly.", "The [[police are]] looking for him."])]),
    "adv_subj": (
        [],
        [U("Fixed phrases", ["so be it", "be that as it may", "come what may"],
           ["If they want to leave, [[so be it]].", "[[Come what may]], we'll finish on time."])],
        [U("Nemainīgas frāzes", ["so be it", "be that as it may", "come what may"],
           ["If they want to leave, [[so be it]].", "[[Come what may]], we'll finish on time."])]),
    "adv_part": (
        [],
        [U("Comment phrases", ["judging by", "generally speaking", "considering"],
           ["[[Judging by]] his face, he wasn't happy.", "[[Generally speaking]], people liked it."])],
        [U("Komentāra frāzes", ["judging by", "generally speaking", "considering"],
           ["[[Judging by]] his face, he wasn't happy.", "[[Generally speaking]], people liked it."])]),
}

ADD["adv_art_time"] = (
    [],
    [U("New Year", ["at New Year", "in the New Year"],
       ["We met [[at New Year]]. (the holiday)", "Prices will rise [[in the New Year]]. (early next year)"])],
    [U("New Year", ["at New Year", "in the New Year"],
       ["We met [[at New Year]]. (svētkos)", "Prices will rise [[in the New Year]]. (nākamā gada sākumā)"])])


def merge(cards):
    for t, (mis, en, lv) in ADD.items():
        for lang, uses in (("en", en), ("lv", lv)):
            c = cards[t][lang]
            c["mistakes"] = c.get("mistakes", []) + [list(m) for m in mis]
            c["uses"] = c.get("uses", []) + uses
