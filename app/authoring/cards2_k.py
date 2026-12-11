"""Rule card: have or have got, questions and negatives (teacher, 11 December). Following Murphy, Essential / English
Grammar in Use, Unit 17 (have and have got). Same layout as cards2_i.py."""

CARDS = {
    "have_got": {
        "en": {
            "choice": {"cols": ["have (with do / does)", "have got"],
                       "rows": [["Question", "*[[Do]] you [[have]] a car?* || *[[Does]] she [[have]] a car?*", "*[[Have]] you [[got]] a car?* || *[[Has]] she [[got]] a car?*"],
                                ["Negative", "*I [[don't have]] a car.* || *She [[doesn't have]] a car.*", "*I [[haven't got]] a car.* || *She [[hasn't got]] a car.*"],
                                ["Short answer", "*Yes, I [[do]]. / No, she [[doesn't]].*", "*Yes, I [[have]]. / No, she [[hasn't]].*"]]},
            "mistakes": [["[[Have]] you a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"],
                         ["Do you have a car? Yes, I [[have]].", "[[Do]] you [[have]] a car? Yes, I [[do]]."],
                         ["[[Has]] he a car? Does he [[has]] a car?", "[[Does]] he [[have]] a car? / [[Has]] he [[got]] a car?"],
                         ["She [[doesn't has]] a car.", "She [[doesn't have]] a car."],
                         ["[[Do]] you [[have got]] a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"]],
            "uses": [{"t": "Both are fine", "s": ["have", "have got"],
                      "ex": ["[[Do]] you [[have]] a pen? = [[Have]] you [[got]] a pen?", "[[Have got]] is more usual in British English."]},
                     {"t": "He, she, it: has, does", "s": ["has", "does", "hasn't", "doesn't"],
                      "ex": ["He [[has]] a car. [[Does]] he [[have]] a car? [[Has]] he [[got]] a car?", "She [[has]] a cat. [[Does]] she [[have]] a cat? [[Has]] she [[got]] a cat?", "Tom [[doesn't have]] a car. = Tom [[hasn't got]] a car."]},
                     {"t": "Actions: only have", "s": ["breakfast", "a shower", "a good time"],
                      "ex": ["I usually [[have]] breakfast at seven.", "Sorry, I can't talk. I'[[m having]] lunch."]}],
            "watch": ["The short answer follows the question: *[[Do]] you…? Yes, I [[do]].* *[[Have]] you [[got]]…? Yes, I [[have]].*"],
        },
        "lv": {
            "choice": {"cols": ["have (ar do / does)", "have got"],
                       "rows": [["Jautājums", "*[[Do]] you [[have]] a car?* || *[[Does]] she [[have]] a car?*", "*[[Have]] you [[got]] a car?* || *[[Has]] she [[got]] a car?*"],
                                ["Noliegums", "*I [[don't have]] a car.* || *She [[doesn't have]] a car.*", "*I [[haven't got]] a car.* || *She [[hasn't got]] a car.*"],
                                ["Īsā atbilde", "*Yes, I [[do]]. / No, she [[doesn't]].*", "*Yes, I [[have]]. / No, she [[hasn't]].*"]]},
            "mistakes": [["[[Have]] you a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"],
                         ["Do you have a car? Yes, I [[have]].", "[[Do]] you [[have]] a car? Yes, I [[do]]."],
                         ["[[Has]] he a car? Does he [[has]] a car?", "[[Does]] he [[have]] a car? / [[Has]] he [[got]] a car?"],
                         ["She [[doesn't has]] a car.", "She [[doesn't have]] a car."],
                         ["[[Do]] you [[have got]] a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"]],
            "uses": [{"t": "Der abi", "s": ["have", "have got"],
                      "ex": ["[[Do]] you [[have]] a pen? = [[Have]] you [[got]] a pen?", "Britu angļu valodā biežāk saka [[have got]]."]},
                     {"t": "He, she, it: has, does", "s": ["has", "does", "hasn't", "doesn't"],
                      "ex": ["He [[has]] a car. [[Does]] he [[have]] a car? [[Has]] he [[got]] a car?", "She [[has]] a cat. [[Does]] she [[have]] a cat? [[Has]] she [[got]] a cat?", "Tom [[doesn't have]] a car. = Tom [[hasn't got]] a car."]},
                     {"t": "Darbības: tikai have", "s": ["breakfast", "a shower", "a good time"],
                      "ex": ["I usually [[have]] breakfast at seven.", "Sorry, I can't talk. I'[[m having]] lunch."]}],
            "watch": ["Īsā atbilde seko jautājumam: *[[Do]] you…? Yes, I [[do]].* *[[Have]] you [[got]]…? Yes, I [[have]].*"],
        },
    },
}


# have in the past (teacher, 11 December): its own topic
CARDS["have_past"] = {
    "en": {
        "choice": {"cols": ["now", "in the past"],
                   "rows": [["Statement", "*I [[have]] a car. / I'[[ve got]] a car.*", "*I [[had]] a car.*"],
                            ["Question", "*[[Do]] you [[have]]…? / [[Have]] you [[got]]…?*", "*[[Did]] you [[have]]…?*"],
                            ["Negative", "*I [[don't have]]… / I [[haven't got]]…*", "*I [[didn't have]]…*"],
                            ["Short answer", "*Yes, I [[do]]. / Yes, I [[have]].*", "*Yes, I [[did]]. / No, I [[didn't]].*"]]},
        "mistakes": [["[[Had]] you a dog?", "[[Did]] you [[have]] a dog?"],
                     ["[[Did]] you [[had]] a good time?", "[[Did]] you [[have]] a good time?"],
                     ["Did you have a good holiday? Yes, we [[had]].", "Did you have a good holiday? Yes, we [[did]]."]],
        "uses": [{"t": "Things you owned", "s": ["when I was a child", "last year"],
                  "ex": ["We [[had]] a dog when I was a child.", "We [[didn't have]] a car."]},
                 {"t": "Actions", "s": ["breakfast", "a good time", "a party"],
                  "ex": ["[[Did]] you [[have]] a good weekend?", "I [[didn't have]] breakfast."]}],
        "watch": ["After *did* and *didn't*: *have*, not *had*."],
    },
    "lv": {
        "choice": {"cols": ["tagad", "pagātnē"],
                   "rows": [["Apgalvojums", "*I [[have]] a car. / I'[[ve got]] a car.*", "*I [[had]] a car.*"],
                            ["Jautājums", "*[[Do]] you [[have]]…? / [[Have]] you [[got]]…?*", "*[[Did]] you [[have]]…?*"],
                            ["Noliegums", "*I [[don't have]]… / I [[haven't got]]…*", "*I [[didn't have]]…*"],
                            ["Īsā atbilde", "*Yes, I [[do]]. / Yes, I [[have]].*", "*Yes, I [[did]]. / No, I [[didn't]].*"]]},
        "mistakes": [["[[Had]] you a dog?", "[[Did]] you [[have]] a dog?"],
                     ["[[Did]] you [[had]] a good time?", "[[Did]] you [[have]] a good time?"],
                     ["Did you have a good holiday? Yes, we [[had]].", "Did you have a good holiday? Yes, we [[did]]."]],
        "uses": [{"t": "Kas piederēja", "s": ["when I was a child", "last year"],
                  "ex": ["We [[had]] a dog when I was a child.", "We [[didn't have]] a car."]},
                 {"t": "Darbības", "s": ["breakfast", "a good time", "a party"],
                  "ex": ["[[Did]] you [[have]] a good weekend?", "I [[didn't have]] breakfast."]}],
        "watch": ["Aiz *did* un *didn't*: *have*, nevis *had*."],
    },
}
