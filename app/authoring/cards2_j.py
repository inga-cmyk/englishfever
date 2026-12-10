"""Rule card: present perfect simple or present perfect continuous (teacher, 10 December). Following Murphy, English
Grammar in Use (5th ed.), Units 9-11. Same layout as cards2_i.py."""

CARDS = {
    "cmp_ppc": {
        "en": {
            "choice": {"cols": ["have / has been + -ing", "have / has + 3rd form"],
                       "rows": [["Meaning", "the activity: is it still going on? || *I'[[ve been painting]] the kitchen. (not finished)*", "the result: it is finished || *I'[[ve painted]] the kitchen. (it's done)*"],
                                ["Question", "How long? || *for two hours, since lunch, all day* ;; || *She'[[s been reading]] all afternoon.*",
                                 "How much? How many? How many times? || *three chapters, twice, a lot* ;; || *She'[[s read]] three chapters.*"]]},
            "mistakes": [["I'[[ve been reading]] three chapters.", "I'[[ve read]] three chapters."],
                         ["I'[[ve been knowing]] her for years.", "I'[[ve known]] her for years."],
                         ["I'[[m waiting]] for an hour.", "I'[[ve been waiting]] for an hour."]],
            "uses": [{"t": "How long or how much?", "s": ["for", "since", "how long", "how many"],
                      "ex": ["Tom'[[s been writing]] emails all morning.", "He'[[s written]] ten emails."]},
                     {"t": "You can see what happened", "s": ["out of breath", "wet", "tired"],
                      "ex": ["Your hands are dirty. [[Have]] you [[been working]] in the garden?"]},
                     {"t": "Both are fine", "s": ["live", "work"],
                      "ex": ["I'[[ve lived]] here for ten years. = I'[[ve been living]] here for ten years."]}],
            "watch": ["Not with *-ing*: *know, have (= own), like, want, believe*. *I'[[ve had]] this car since 2020.*"],
        },
        "lv": {
            "choice": {"cols": ["have / has been + -ing", "have / has + 3. forma"],
                       "rows": [["Nozīme", "pati darbība: vai tā vēl turpinās? || *I'[[ve been painting]] the kitchen. (nav pabeigts)*", "rezultāts: tas ir pabeigts || *I'[[ve painted]] the kitchen. (gatavs)*"],
                                ["Jautājums", "Cik ilgi? || *for two hours, since lunch, all day* ;; || *She'[[s been reading]] all afternoon.*",
                                 "Cik daudz? Cik reižu? || *three chapters, twice, a lot* ;; || *She'[[s read]] three chapters.*"]]},
            "mistakes": [["I'[[ve been reading]] three chapters.", "I'[[ve read]] three chapters."],
                         ["I'[[ve been knowing]] her for years.", "I'[[ve known]] her for years."],
                         ["I'[[m waiting]] for an hour.", "I'[[ve been waiting]] for an hour."]],
            "uses": [{"t": "Cik ilgi vai cik daudz?", "s": ["for", "since", "how long", "how many"],
                      "ex": ["Tom'[[s been writing]] emails all morning.", "He'[[s written]] ten emails."]},
                     {"t": "Redzams, kas noticis", "s": ["out of breath", "wet", "tired"],
                      "ex": ["Your hands are dirty. [[Have]] you [[been working]] in the garden?"]},
                     {"t": "Der abi", "s": ["live", "work"],
                      "ex": ["I'[[ve lived]] here for ten years. = I'[[ve been living]] here for ten years."]}],
            "watch": ["Bez *-ing*: *know, have (= piederēt), like, want, believe*. *I'[[ve had]] this car since 2020.*"],
        },
    },
}
