"""Rule card: present simple or present continuous (teacher, 10 December). Following Murphy, English Grammar in Use
(5th ed.), Units 3-4 (present continuous and present simple, verbs not used in the continuous). Same layout as the
comparing-past-tenses cards (cards2_f.py)."""

CARDS = {
    "cmp_pres": {
        "en": {
            "choice": {"cols": ["present continuous (am / is / are + -ing)", "present simple"],
                       "rows": [["Meaning", "happening now, around now || *Please be quiet. I'[[m working]].*", "in general, again and again, always true || *I [[work]] in a bank.*"],
                                ["Time", "for a short time, changing || *now, at the moment, today, this week, Look!* ;; || *She'[[s staying]] with friends this week.*",
                                 "for a long time, permanent || *every day, usually, often, never, on Mondays* ;; || *She [[lives]] in Riga.*"]]},
            "mistakes": [["Look! It [[rains]].", "Look! It'[[s raining]]."],
                         ["I [[am going]] to work by bus every day.", "I [[go]] to work by bus every day."],
                         ["I [[am knowing]] the answer.", "I [[know]] the answer."]],
            "uses": [{"t": "Now or usually?", "s": ["now", "usually", "every day"],
                      "ex": ["Anna [[is having]] lunch now. She usually [[has]] lunch at one."]},
                     {"t": "For a short time or for a long time?", "s": ["this week", "these days", "always"],
                      "ex": ["I'[[m working]] from home this week. I usually [[work]] in the office."]},
                     {"t": "Questions: what now or what in general?",
                      "ex": ["What [[are]] you [[doing]]? (now)", "What [[do]] you [[do]]? (your job)"]}],
            "watch": ["Some verbs are not used in the continuous: *know, want, like, love, need, understand, believe, mean, remember, belong*: *I [[want]] a coffee now.*",
                      "*think* = believe: present simple (*I [[think]] it's a good idea*); *think* = consider: continuous (*I'[[m thinking]] about the problem*). The same with *have* = own / *have* = eat, take: *She [[has]] a car. She'[[s having]] a shower.*"],
        },
        "lv": {
            "choice": {"cols": ["Present Continuous (am / is / are + -ing)", "Present Simple"],
                       "rows": [["Nozīme", "notiek tagad, šajā laikā || *Please be quiet. I'[[m working]].*", "vispār, atkal un atkal, vienmēr patiess || *I [[work]] in a bank.*"],
                                ["Laiks", "īslaicīgi, mainās || *now, at the moment, today, this week, Look!* ;; || *She'[[s staying]] with friends this week.*",
                                 "ilgstoši, pastāvīgi || *every day, usually, often, never, on Mondays* ;; || *She [[lives]] in Riga.*"]]},
            "mistakes": [["Look! It [[rains]].", "Look! It'[[s raining]]."],
                         ["I [[am going]] to work by bus every day.", "I [[go]] to work by bus every day."],
                         ["I [[am knowing]] the answer.", "I [[know]] the answer."]],
            "uses": [{"t": "Tagad vai parasti?", "s": ["now", "usually", "every day"],
                      "ex": ["Anna [[is having]] lunch now. She usually [[has]] lunch at one."]},
                     {"t": "Īsu laiku vai ilgstoši?", "s": ["this week", "these days", "always"],
                      "ex": ["I'[[m working]] from home this week. I usually [[work]] in the office."]},
                     {"t": "Jautājumi: ko tagad vai ko vispār?",
                      "ex": ["What [[are]] you [[doing]]? (tagad)", "What [[do]] you [[do]]? (tavs darbs)"]}],
            "watch": ["Dažus darbības vārdus nelieto Continuous formā: *know, want, like, love, need, understand, believe, mean, remember, belong*: *I [[want]] a coffee now.* Latviski \"es gribu\" var nozīmēt arī \"tagad\", bet angliski paliek *want*.",
                      "*think* = uzskatīt: Present Simple (*I [[think]] it's a good idea*); *think* = domāt, apsvērt: Continuous (*I'[[m thinking]] about the problem*). Tāpat *have* = piederēt / *have* = ēst, iet dušā: *She [[has]] a car. She'[[s having]] a shower.*"],
        },
    },
}
