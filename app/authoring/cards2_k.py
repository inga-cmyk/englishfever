"""Rule card: have or have got, questions and negatives (teacher, 11 December). Following Murphy, Essential / English
Grammar in Use, Unit 17 (have and have got). Same layout as cards2_i.py."""

CARDS = {
    "have_got": {
        "en": {
            "choice": {"cols": ["have (with do / does)", "have got"],
                       "rows": [["Question", "*[[Do]] you [[have]] a car?* || *[[Does]] she [[have]] a car?*", "*[[Have]] you [[got]] a car?* || *[[Has]] she [[got]] a car?*"],
                                ["Negative", "*I [[don't have]] a car.* || *She [[doesn't have]] a car.*", "*I [[haven't got]] a car.* || *She [[hasn't got]] a car.*"],
                                ["Short answer", "*Yes, I [[do]]. / No, she [[doesn't]].*", "*Yes, I [[have]]. / No, she [[hasn't]].*"]]},
            "mistakes": [["[[Do]] you [[have got]] a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"],
                         ["She [[doesn't has]] a car.", "She [[doesn't have]] a car."],
                         ["I'[[m having]] a car.", "I [[have]] a car. / I'[[ve got]] a car."]],
            "uses": [{"t": "Both are fine", "s": ["have", "have got"],
                      "ex": ["*Do you have a pen? = Have you got a pen?*", "*Have got* is more usual in British English."]},
                     {"t": "In the past: only did + have", "s": ["had", "did"],
                      "ex": ["[[Did]] you [[have]] a dog when you were a child?", "We [[didn't have]] a car."]},
                     {"t": "Actions: only have", "s": ["breakfast", "a shower", "a good time"],
                      "ex": ["I usually [[have]] breakfast at seven.", "Sorry, I can't talk. I'[[m having]] lunch."]}],
            "watch": ["*Have you a car? I haven't a car.* are old-fashioned. Say *Do you have…? / Have you got…?*"],
        },
        "lv": {
            "choice": {"cols": ["have (ar do / does)", "have got"],
                       "rows": [["Jautājums", "*[[Do]] you [[have]] a car?* || *[[Does]] she [[have]] a car?*", "*[[Have]] you [[got]] a car?* || *[[Has]] she [[got]] a car?*"],
                                ["Noliegums", "*I [[don't have]] a car.* || *She [[doesn't have]] a car.*", "*I [[haven't got]] a car.* || *She [[hasn't got]] a car.*"],
                                ["Īsā atbilde", "*Yes, I [[do]]. / No, she [[doesn't]].*", "*Yes, I [[have]]. / No, she [[hasn't]].*"]]},
            "mistakes": [["[[Do]] you [[have got]] a car?", "[[Do]] you [[have]] a car? / [[Have]] you [[got]] a car?"],
                         ["She [[doesn't has]] a car.", "She [[doesn't have]] a car."],
                         ["I'[[m having]] a car.", "I [[have]] a car. / I'[[ve got]] a car."]],
            "uses": [{"t": "Der abi", "s": ["have", "have got"],
                      "ex": ["*Do you have a pen? = Have you got a pen?*", "Britu angļu valodā biežāk saka *have got*."]},
                     {"t": "Pagātnē: tikai did + have", "s": ["had", "did"],
                      "ex": ["[[Did]] you [[have]] a dog when you were a child?", "We [[didn't have]] a car."]},
                     {"t": "Darbības: tikai have", "s": ["breakfast", "a shower", "a good time"],
                      "ex": ["I usually [[have]] breakfast at seven.", "Sorry, I can't talk. I'[[m having]] lunch."]}],
            "watch": ["*Have you a car? I haven't a car.* ir vecmodīgi. Saki *Do you have…? / Have you got…?*"],
        },
    },
}
