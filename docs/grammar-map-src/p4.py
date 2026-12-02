# Grammar map data, part 4: C1, the ten strands of the reference list. All example sentences are our own (rewritten 13 November after the second reader).
# Sources seen: test-english C1 pages (teacher's screenshots): "Advanced present simple and present continuous" (explanation, chart, exercises 1 and 3);
# "Advanced past simple, past continuous & past perfect" (the lower half of the explanation, exercise 1); "Will, would" (chart, will in full, would in part); "Should" (in full).
# Hewings, Advanced Grammar in Use, 3rd ed. (AGU): unit titles; rule text of units 1-6, 15-17, 39-42, 55, 58, 59, 99, 100. Gold New Edition C1, Grammar reference (17 pages).
from lib import P, AREA
TE1 = 'C1: Advanced present simple and present continuous (page seen)'
TE2 = 'C1: Advanced past simple, past continuous and past perfect (page seen in part)'
TE2N = 'C1: Advanced past simple, past continuous and past perfect (not in the part of the page seen)'
TE4 = 'C1: Advanced modals: will, would, should (page seen)'
NS = ' (test-english page not seen yet)'
TE3 = 'C1: The perfect tenses: forms and uses (page seen)'
TE7 = 'C1: Subject-verb agreement: advanced rules (page seen)'
TE8 = 'C1: Prepositions: position and advanced patterns (page seen in part)'
TE8N = 'C1: Prepositions: position and advanced patterns (not in the part of the page seen)'
TE10 = 'C1: Advanced word order (page seen)'
TE10N = 'C1: Advanced word order (page seen; this point is not on it)'
TE9 = 'C1: Advanced participle clauses (page seen)'
TE5 = 'C1: Advanced modals: can / be able to, may / might (page seen)'
TE6 = 'C1: The subjunctive: present and past (page seen)'

AREA('C1 · 1 Advanced present simple and continuous')
P('x_pres_story', 'The narrative present in stories, jokes and anecdotes', 'C1', "Tells an informal story in the present to make it vivid: events in the present simple, the background in the present continuous: So I'm standing in the queue when this woman turns round and hands me her dog.",
  n='narr_mix ps_pc', v='narr_mix', e='Mixes the two systems in one sentence (*So I stood in the queue and this woman hands me her dog*); uses the story present in a formal report', m='AGU 2', t=TE1,
  g='B2 present simple: stories and commentaries')
P('x_pres_comment', 'Live commentary, demonstrations and instructions', 'C1', "Uses the present simple for actions described as they happen and for steps shown to somebody: Ozols wins the ball, turns and shoots. Now you fold the paper in half and press down.",
  n='ps_pc', v='pc_form', e='*Ozols is winning the ball and is shooting* for quick completed actions in a commentary', m='AGU 2', t=TE1, g='B2 present simple: stories and commentaries')
P('x_performative', 'Performative verbs: I admit, I apologise, I promise, I suggest', 'C1', "Does the thing by saying it, in the present simple: I admit I was wrong. We apologise for the late reply; knows that in the negative some of these verbs may be continuous with no change (I don't suggest / I'm not suggesting you were careless).",
  n='ps_pc rv_to rv_prep_ing', v='pc_form', e="*I'm admitting I was wrong; I'm thanking you for your help* said as the act itself", m='AGU 1', t=TE1, g='B1-B2 present simple: speech act verbs')
P('x_headline', 'Headlines, summaries and the contents of books and films', 'C1', "Reads and writes the present simple for recent events in headlines and for what a book, film or article says: Minister quits over tax claims. In the last chapter the author explains her method.",
  n='pp_ps_now', v='pp_just', e='*Minister has quit / is quitting over tax claims* as a headline; *In the film a retired pilot was returning to his village*', m='AGU 2', t=TE1, g='C1 present simple: reporting verbs')
P('x_i_hear', "I hear, I gather, they say, Ilze tells me: news we have received", 'C1', "Introduces something heard or read with a present reporting verb: I gather you've moved. Ilze tells me you're looking for a flat. They say the bridge will be closed all summer.",
  n='rep_stay', v='rep_backshift pp_just', e="*I am hearing you've moved; I gather that you were looking for a flat* for a present situation", m='AGU 2', t=TE1, g='C1 present simple: reporting verbs (wide range)')
P('x_state_cont', "State verbs in the continuous: we're loving it, you're being very quiet", 'C1', "Uses the continuous with be, like, love, look, sound for a temporary or changing state (We're loving the new office. You're being very quiet today) and keeps believe, consist of, doubt, own, belong, possess simple.",
  n='stative2 pc_temp', v='stative stative2', e="*The team is consisting of six people; I'm doubting it; This flat is belonging to my aunt*; *You are very quiet today* where the passing behaviour is the point", m='AGU 1', t=TE1,
  g='B1 present continuous: temporary situations (the state-verb use is not a separate EGP entry)', s='Gold C1 reference, unit 1, Stative and dynamic verbs')
P('x_mental_cont', "Mental-state verbs in the continuous: I'm finding, I'm realising, she's regretting", 'C1', "Shows that a thought or feeling has just started or is changing (find, think, realise, regret, understand): I'm realising how little time we have; keeps agree, believe, know, prefer simple.",
  n='stative2', v='stative2 x_state_cont', e="*I'm knowing; I'm preferring tea these days; I'm agreeing with you*; *I realise* where the new, growing awareness is meant", m='AGU 1', t=TE1, g='B1 mental process verbs with the present simple')
P('x_polite_cont', "The present continuous for politeness: I'm wondering whether …, We're hoping to …", 'C1', "Softens a request or a plan: I'm wondering whether you could look at my draft. We're hoping to move in by May.",
  n='requests iq_yn', v='requests x_past_polite', e="*I'm wondering can you look at my draft; I wonder that you could*; a bare *I hope you can look at it soon* to a senior person where the softer form is expected", m='AGU 1 (modals with performatives)', t=TE1,
  g='C2 present continuous: politeness')
P('x_always_cont', 'Always, constantly, forever + continuous: characteristic behaviour; usually + continuous at a time', 'C1', "Marks behaviour as typical, with irritation, surprise or approval (My neighbour is forever borrowing my ladder. She's always thinking of new ideas), and describes a routine in progress at a time (Don't ring at seven: we're usually putting the children to bed then).",
  n='pc_always', v='ps_form', e="*She constantly changes the plan!* is correct but loses the complaint; *We usually put the children to bed at seven* where 'in the middle of it' is meant", m='AGU 2', t=TE1,
  g='B2, C2 present continuous with adverbs of indefinite frequency')

AREA('C1 · 2 Advanced past simple, past continuous and past perfect')
P('x_past_both', 'Past continuous or past simple for two past activities: in progress or complete', 'C1', "Chooses by emphasis when both are possible: While I was training as a nurse, I was sharing a flat (in progress) / When I trained as a nurse … (I finished the course).",
  n='pastc_two past_seq', v='past_seq', e='Treats one of the two as wrong; *He was sitting down when the bell rang* for two events that follow each other', m='AGU 4', t=TE2N,
  g='C1 past simple: complex ordering of past events', s='Gold C1 reference, unit 2, Narrative tenses')
P('x_pastc_repeat', 'Past continuous for repeated actions in a limited period', 'C1', "Stresses that a repeated action belonged to a temporary period: During the audit we were staying late most evenings. While my car was being repaired, I was cycling to work every day.",
  n='past_seq', v='past_seq used_to', e='*We were flying to Oslo four times last year* (a plain count needs the past simple)', m='AGU 4', t=TE2, g='B1 past continuous: repeated events')
P('x_pastc_always', 'Was always doing: irritation about a past habit', 'C1', "Complains about what somebody kept doing: He was always leaving the lights on. She was forever criticising the food.",
  n='pc_always pastc_form', v='x_pastc_repeat used_to', e="*He always left the lights on* is correct but neutral; *He was always leave; He had always leaving*", m='AGU 2 (the present form); the past form is not in the units read', t=TE2,
  g='A2-B1 past continuous with adverbs')
P('x_past_polite', "Past forms for politeness: I was wondering if …, I wanted to ask …, We were hoping …", 'C1', "Makes a present request more distant, and so more polite, with a past form: I was wondering if you might have a minute. I wanted to ask you about Friday.",
  n='x_polite_cont pastc_form', v='x_polite_cont', e="*I had wondered if you might help* as a request now; answers *I wanted to ask …* as if it were about the past", m='AGU 4', t=TE2,
  g='B2 past continuous: politeness; B2 past simple: politeness (I wondered, I wanted); C1 past simple: politeness (I thought)')
P('x_past_intend', 'Hopes and plans that came to nothing: was meaning to, had hoped, had expected', 'C1', "Says what somebody intended or expected and did not get, with the past continuous or the past perfect: I was meaning to write, but the week got away from me. We had hoped the weather would hold.",
  n='fut_past pastp_form', v='fut_past', e="*I was meaning write; We have hoped the weather would hold* about last week; *They expected a bigger crowd* where the disappointment is the point", m='AGU 4, 5', t=TE2, g='B1-B2 future in the past',
  s='Gold C1 reference, Future in the past: advanced features')
P('x_pastp_choice', 'Past perfect or past simple when both are possible', 'C1', "Uses the past perfect once to step back and then returns to the past simple, and knows that after, before and by the time often make it unnecessary: She had packed her bags and then called a taxi. After he locked / had locked the office, he went home.",
  n='pastp_order narr_mix rep_backshift2', v='pastp_order', e='Past perfect for every earlier action in a chain (*After I had got up I had made coffee and had left*); takes *After he locked the office* for a mistake', m='AGU 5', t=TE2,
  g='B2 past perfect: change of situation; C1 past simple: complex ordering of past events', s='Gold C1 reference, unit 2, Narrative tenses')
P('x_pastp_deduce', 'Past perfect (continuous) for a conclusion about what had happened; the cause of a past state', 'C1', "Explains a past scene by what came before it: Someone had obviously moved the files. He was hoarse because he had been shouting all afternoon.",
  n='pastpc_vs deduction_past', v='pastpc_vs', e="*He was hoarse because he was shouting all afternoon* (he had stopped); *Someone has obviously moved the files* about a past moment", m='AGU 5 (unit 7 is not in the uploaded text)', t=TE2,
  g='B2 past perfect continuous: results; background information')
P('x_pastpc_choice', 'Past perfect continuous, past perfect or past continuous', 'C1', "Chooses among an activity up to a past moment (had been doing), its finished amount or a state (had done) and what was in progress at the moment itself (was doing), also where two are possible: I hadn't been working there long when the firm was sold.",
  n='pastpc_vs', v='pastpc_vs', e="*We had been knowing each other for years; She had been ringing three times before I answered*", m='AGU 7 (title from memory: the unit is not in the uploaded text)', t=TE2N,
  g='B2 past perfect continuous: results, background', s='Gold C1 reference, unit 2 (the practice contrasts these three forms)')
P('x_unreal_past', "Past forms that are not about the past: as if you were, I wish I had kept", 'C1', "Uses a past form for something unreal now and a past perfect for something unreal then, after as if, wish, if only, would rather, it's time: You talk as if you owned the place. I wish I had kept the receipt.",
  n='wish_past senses_like its_time_past', v='x_subj_were wish_pres', e="*You talk as if you own the place* for something clearly untrue; *I wish I have kept the receipt; I wish I knew the answer earlier* about yesterday", m='AGU 85 (title seen, text not read)', t=TE2 + ' (exercise 1); ' + TE6,
  g='B1 past simple with wish; B2 past perfect after if only and wish', s='Gold C1 reference, Hypothetical meaning')

AREA('C1 · 3 The perfect tenses: forms and uses')
P('x_perf_aspect', 'The perfect in every time and form: have done, had done, will have done, to have done, having done', 'C1', "Sees one meaning in all perfect forms, 'before a point in time', and uses the right one after modals, to and prepositions: He is thought to have left the country. She denied having read the letter.",
  n='fut_perf vp_complex deduction_past', v='vp_complex', e="*He is thought to left the country; She denied to have read it; After have eaten*", m='AGU 3, 5, 6, 11', t=TE3,
  g='C2 passives: non-finite perfect clauses and complements', s='Gold C1 reference, unit 1, Perfect aspect')
P('x_pp_period', 'This morning, today, this week: two correct sentences, two moments of speaking', 'C1', "Reads from the tense when the sentence is said, and chooses it the same way: I didn't check my email this morning (said in the afternoon) / I haven't checked my email this morning (said at ten). At B1 the context decides; here both sentences are correct and the meaning differs.",
  n='pp_ps_now', v='pp_ps_now', e='Takes one of the two sentences for a mistake; one fixed tense for *today / this week*, whatever the moment of speaking', m='AGU 3', t='C1: The perfect tenses: forms and uses (page seen; this point is not on it)', g='B1 present perfect: unfinished')
P('x_since_clause', "Tenses with since: Since she joined … have doubled; since I've had this job", 'C1', "Uses the past simple in the since-clause for a point in the past and the present perfect there when both situations still continue: Since she joined the team, sales have doubled. I haven't slept well since I've had this job.",
  n='pp_for_since', v='pp_for_since', e="*Since she has joined the team, sales doubled; Since I have this job I didn't sleep well*", m='AGU 3', t=TE3, g='B1 present perfect: duration with since')
P('x_time_perf', "The moment / once / by the time + present perfect for the future, + past simple for the past", 'C1', "Refers to the future with the present perfect in the time clause and to the past with the past simple: Text me the moment you've landed. The moment we landed, I texted her. Once you've paid, the order can't be changed.",
  n='when_done', v='when_done fut_time_clause', e="*Once you paid, the order can't be changed; I'll text you the moment I landed*", m='AGU 3', t=TE3, g='C1 present simple with by the time')
P('x_first_time', "It's the second time he has …; it was the first time I had …", 'C1', "Keeps the perfect after It / This / That is (was) the first time, with the tense that matches: It's the second time he has missed the deadline. It was the first time I had spoken in public.",
  n='pp_first_time pastp_form', v='pp_first_time', e="*It was the first time I spoke in public; This is the first time I am seeing snow*", m='AGU 3', t=TE3, g='not found in EGP')
P('x_ppc_adv', 'Present perfect continuous or simple: repeated actions, changes, amounts', 'C1', "Uses the continuous for an activity or repeated action up to now and the simple for a result, a number or a state, also where both are possible with a difference of emphasis: I've been ringing the bank all morning / I've rung the bank four times. Rents have been going up for years / have gone up by 8 per cent.",
  n='pp_ppc', v='pp_ppc', e="*I've been ringing the bank four times; Rents have been going up by 8 per cent; I've been having this phone since May*", m='AGU 6', t=TE3,
  g='B1 present perfect continuous: repeated continuing events; B2 recent past', s='Gold C1 reference, unit 1, Present perfect simple and continuous')

P('x_perf_cont_all', 'Perfect simple or continuous in the past and the future as well', 'C1', "Carries the same choice into every time: She had painted the fence before the rain came / She had been painting all morning, so her arms ached. By May I'll have taught here for ten years / I'll have been teaching here for ten years.",
  n='pastpc_vs fut_perf_cont x_ppc_adv', v='x_ppc_adv pastpc_vs', e="*By May I'll have been knowing her for ten years; She had been painting two rooms before lunch; By next week she will work on the project for six months*", m='AGU 6, 11 (unit 7 is not in the uploaded text)', t=TE3,
  g='B2 future perfect continuous: looking back from a point in the future; B2 past perfect continuous')

AREA('C1 · 4 Advanced modals: will, would, should')
P('x_will_habit', 'Will and would for characteristic behaviour and for what is always true', 'C1', "Describes what is typical now with will and what was typical with would, never one particular occasion: Our cat will sit at the window for hours. Wood will float. As students we would cook together every Sunday.",
  n='would_habit', v='would_habit used_to', e="*Last night he would cook dinner* (one occasion); *The cat will sit there for hours* understood as a prediction; *I would be very shy as a child* (a state needs used to)", m='AGU 16', t=TE4,
  g='C1 will: habitual and typical; B2 would: habitual past')
P('x_will_crit', "Will, won't and wouldn't to criticise a habit; if you will …", 'C1', "Criticises what somebody typically does or did: She will interrupt when I'm on the phone! He won't listen to advice. 'I've got a headache.' 'Well, if you will stare at a screen all night …'",
  n='x_will_habit', v='x_always_cont', e="'Corrects' *if you will stare at a screen* to *if you stare* and loses the criticism; reads *She will interrupt* as a prediction", m='AGU 16', t=TE4, g='C2 will: willfulness or disapproval')
P('x_will_assume', "Will for an assumption: That'll be the courier. He'll have heard by now.", 'C1', "Draws a confident conclusion about the present with will (be doing) and about the past with will have done: Don't ring now: they'll be having lunch. He'll have heard the news by now.",
  n='deduction_past fut_perf', v='deduction_past', e="*He will hear the news by now; They will have lunch now* as a guess about this moment; every *will have done* read as future", m='AGU 16', t=TE4,
  g='C1 future perfect simple: assumptions; C2 future perfect continuous: assumptions')
P('x_would_have', 'Would have done without if: an imagined past', 'C1', "Says what would have happened in other circumstances, with the condition left unsaid: I would have come, but nobody told me. I'd have chosen the blue one.",
  n='c3', v='c3 x_will_assume', e="*I will have come, but nobody told me; I would come yesterday, but I was busy; I had come, but*", m='AGU 16', t=TE4, g='B1 would: imagined situations in the past')
P('x_wont_refuse', "Wouldn't for refusal on one occasion", 'C1', "Uses won't and wouldn't for refusal, also of things and also on one occasion, where positive would is not possible: The printer wouldn't work this morning. She wouldn't sign.",
  n='wont_refuse would_habit', v='x_will_habit', e="*She would sign the form yesterday* meaning she agreed once; *The printer didn't want to work*", m='AGU 16', t=TE4, g='B1 would: willingness in the past')
P('x_would_soft', "Would for distance: I'd say, I'd have to disagree, I would have thought", 'C1', "Makes an opinion less direct: I'd say that's about right. I'd have to disagree there. I would have thought the earlier train was safer.",
  n='requests c2 c3', v='x_polite_cont', e="*I will say that's about right; I would to say; I would thought*", m='AGU 16 (not in the part of the unit read)', t=TE4, g='B1 would: indirectness; C1-C2 would with adverbs')
P('x_should_expect', 'Should for a logical conclusion; should have: expectation or criticism', 'C1', "Concludes from what is known (Forty chairs should be enough) and reads should have done both ways: The parcel should have arrived by now (I expect so) / You should have phoned (you did not).",
  n='should_expect should_have', v='should_have deduction', e="Every *should have done* read as criticism; *Forty chairs must be enough* where it is only a calculation", m='AGU 20 (title seen, text not read)', t=TE4,
  g='B1 should: likelihood; B2 should: expectations', s='Gold C1 reference, Modal verbs')
P('x_if_will', 'If you will / would …; if you should …; Should you …', 'C1', "Uses will or would after if for willingness or a polite request and should for a small chance, with or without inversion: If you will follow me, I'll show you the room. If you should change your mind, call me. Should you change your mind, …",
  n='c1 c_inv', v='c1 c_inv', e="Rejects every *will* after *if*; *If you would change your mind, call me; Should you will change your mind*", m='AGU 83, 84', t=TE4, g='C1 if + should, formal, polite; C1 inverted conditional with should',
  s='Gold C1 reference, Conditionals: advanced features')
P('x_should_purpose', 'So that … should, in case … should (formal)', 'C1', "Uses should in formal purpose clauses and after in case for a small chance: He spoke quietly so that he shouldn't wake the baby. Keep the receipt in case you should need it.",
  n='purpose_so_that in_case', v='purpose_so_that', e="*so that he shouldn't to wake; in case you will need it; so that he doesn't woke*", m='AGU 81 (title seen, text not read)', t=TE4, g='B1 subordinated clauses: purpose, result')

AREA('C1 · 5 Advanced modals: can / be able to, may / might')
P('x_can_typical', 'Can and could for what is sometimes true', 'C1', "Says that something happens sometimes or is typical: Winters here can be very long. My uncle could be quite stubborn.",
  n='deduction could_past', v='deduction', e="*Winters here may be very long* for a known tendency; *It can be snowing now* for a guess about this moment", m='AGU 15', t=TE5,
  g='B1-B2 can: general truths and tendencies', s='Gold C1 reference, Modal verbs: Ability')
P('x_can_could', "Can or could: a real or a theoretical possibility; can't for impossible", 'C1', "Uses can for what really happens or is quite possible and could for what is only theoretical or less likely: We can take the early ferry (it runs every day) / We could take the early ferry (if there is one); uses can't, not couldn't, for what is impossible now and can't have / couldn't have done for the past.",
  n='deduction x_can_typical', v='x_can_typical might', e="*Living alone can be lonely, I imagine* said by somebody who has never tried it (could); *That can be true* for a guess (could / may)", m='AGU 15', t=TE5,
  g='B2 can: guesses and predictions; C1 can: past negative, deductions')
P('x_able_limits', "Can or be able to: where each is preferred; could with see, hear, remember", 'C1', "Prefers can as we speak, before passives and for general ability, and uses could for one past moment with verbs of the senses and thinking and after hardly, almost, the only thing: These forms can be filled in online. I could hear the sea from my room.",
  n='able_once be_able', v='able_once', e="*The forms are able to be filled in online; I was able to hear the sea; He could reach the summit at the third attempt* for one achievement", m='AGU 15', t=TE5, g='B1 be able to: past')
P('x_allowed_once', 'Could or was allowed to: permission on one occasion', 'C1', "Uses was allowed to, not could, for permission given once, and either form in the negative: We could stay up late on Saturdays (always). Last night the children were allowed to stay up.",
  n='allowed_to able_once', v='able_once', e="*Last night the children could stay up till eleven* (= got permission once)", m='AGU 15', t=TE5, g='B1 could: permission; be allowed to')
P('x_may_might', 'May or might: formal or everyday; no may in questions about possibility', 'C1', "Prefers may in academic and formal language and might in speech, and asks Could …? or Is … likely to …? instead of May …?: The results may indicate a wider problem. I might pop round later. Could the figures be wrong? May stays in formal requests and offers: May I add something?",
  n='might likely_bound', v='might', e="*May the figures be wrong? May she accept the offer?*", m='AGU 17', t=TE5, g='B2 may: formal uses; C1 might: questions')
P('x_may_but', 'May / might … but: admitting a point before disagreeing', 'C1', "Concedes one thing and stresses another: The flat may be small, but it's bright. She might not have much experience, but she learns fast.",
  n='deduction_past contrast_b2', v='contrast_b2', e="*The flat can be small, but it's bright; She may not much experience; Maybe the flat is small, but* (weaker)", m='AGU 17', t=TE5, g='C2 may: concession')
P('x_may_well', "May well, might as well; You might have warned me", 'C1', "Strengthens a possibility (They may well cancel the flight), suggests the only sensible thing (There's no bus, so we might as well walk) and reproaches (You might have warned me!).",
  n='deduction_past should_have', v='should_have', e="*They may good cancel; We might as well to walk; You might warned me*", m='AGU 17 (may / might have; the fixed phrases from memory)', t=TE5,
  g='C1 may well; C2 may as well, might as well; C1 might: polite criticism; C1 could: criticism')
P('x_might_cont', 'May / might be doing, may / might have been doing', 'C1', "Talks about a possible activity in the future, now or in the past: This time next week I may be sitting on a beach. He might have been joking. By Friday I might have finished.",
  n='modals_cont fut_cont', v='modals_cont', e="*I can be sitting on a beach next week* (not can); *He might been joking; He might have be joking*", m='AGU 17', t=TE5, g='C1 future continuous: expectations with might or may')

AREA('C1 · 6 The subjunctive: present and past')
P('x_subj_present', 'The present subjunctive: The board demanded that the director resign', 'C1', "Uses the base form for every person after demand, insist, recommend, propose, request, suggest (that), with not before it and be + third form in the passive: They insisted that she not be informed. We propose that the fee be reduced.",
  n='rv_that rv_obj_to pas_inf_ing', v='rv_obj_to rv_ing', e="PATTERN: *The board demanded the director to resign; demanded that the director resigns* in a formal letter; *that she doesn't be informed*", m='AGU 39', t=TE6,
  g='C1 present simple after speech act verbs expressing suggestions and obligation')
P('x_subj_should', 'That … should, the subjunctive or an ordinary tense: three levels of formality', 'C1', "Moves between The doctor recommended that she should rest (neutral, British), that she rest (formal) and that she rests (informal) and chooses by the situation.",
  n='x_subj_present should', v='x_subj_present', e="Treats two of the three as mistakes; *recommended that she should to rest; recommended her that she rest*", m='AGU 39', t=TE6 + '; ' + TE4,
  g='C1 should: after if clauses, inversion (the that-clause use is not a separate EGP entry)')
P('x_subj_adj', "After it is vital / essential / important that …, and after nouns: the request that …", 'C1', "Uses the subjunctive or should after adjectives and nouns of necessity: It is vital that every guest sign the register. Our request that the meeting be postponed was refused.",
  n='x_subj_present there_it_prep', v='vp_adj_to', e="*It is vital that every guest is signing the register* in a formal text; *It is important for that he comes*", m='AGU 39', t=TE6 + '; ' + TE4,
  g='B1-B2 it + be + adjective + that clause')
P('x_should_react', "Should for a reaction: It's odd that she should say that", 'C1', "Shows surprise, regret or disbelief about a fact with should in the that-clause, and an ordinary tense in less formal style: I'm amazed that he should have forgotten.",
  n='x_subj_should', v='x_subj_adj', e="A subjunctive here (*I'm amazed that he forget*): after reactions only should or an ordinary tense is possible", m='AGU 39', t=TE6 + '; ' + TE4, g='not a separate EGP entry')
P('x_subj_were', 'The past subjunctive: if I were, I wish it were, as if I were, if … were to', 'C1', "Uses were for all persons in unreal and formal contexts and were to for an unlikely future: If the bank were to refuse, we would sell the car. She speaks to me as if I were a child.",
  n='c2_were wish_pres senses_like', v='c2_were x_unreal_past', e="*If the bank would refuse; as if I am a child* for something untrue; *If I were to knew*", m='AGU 85 (title seen, text not read)', t=TE6,
  g='C2 if it were + to-infinitive, formal; C2 inverted were + to-infinitive')
P('x_rather_perf', "I'd rather you had told me: the unreal past about the past", 'C1', "Regrets what somebody did with would rather / would sooner + past perfect, next to wish + past perfect: I'd rather you had told me before the meeting. I'd sooner she hadn't sold it.",
  n='rather_you wish_past', v='rather_you wish_past', e="*I'd rather you told me yesterday; I'd rather you wouldn't have sold it*", m='AGU: no unit of its own (not checked)', t=TE6 + ' (the past perfect for an unreal past; would rather + past perfect is not on the page)',
  g='not found in EGP', s='Gold C1 reference, Hypothetical meaning (would rather + past simple / + past perfect)')
P('x_subj_fixed', 'Fixed subjunctive phrases: be that as it may, so be it, come what may, suffice it to say', 'C1', "Understands and uses the set phrases that keep the old subjunctive.",
  n='x_subj_present', e='Changes the phrase to an ordinary tense (*be that as it is; so is it*)', m='not in the AGU units read', t=TE6, g='not found in EGP')

AREA('C1 · 7 Subject-verb agreement: advanced rules')
P('x_agr_complex', 'Long subjects: the main noun, together with …, a subject after the verb', 'C1', "Makes the verb agree with the main noun of a long subject, does not count a phrase with together with or as well as, and finds the subject when it follows the verb: The cost of the repairs was higher than expected. The manager, together with two assistants, is meeting the client. At the end of the corridor are two meeting rooms.",
  n='agr_head', v='agr_head', e="AGREE: *The cost of the repairs were higher; The manager, together with two assistants, are meeting the client; At the end of the corridor is two meeting rooms*", m='AGU 40', t=TE7, g='not a separate EGP entry')
P('x_agr_clause', 'A clause as the subject; the subject, not the complement, decides', 'C1', "Uses a singular verb after an -ing clause, an infinitive or another clause as subject, either form after a what-clause before a plural noun, and makes be agree with the subject: Working night shifts affects your sleep. How they got in is still unclear. What we need is (are) more volunteers. The biggest cost is the salaries.",
  n='vp_ing_subject iq_subject cleft', v='x_agr_complex', e="AGREE: *Working night shifts affect your sleep; How they got in are unclear; The biggest cost are the salaries*", m='AGU 40', t=TE7, g='not a separate EGP entry')
P('x_agr_rel', 'One of the teachers who run …; the only teacher who runs …', 'C1', "Makes the verb in a relative clause agree with what who or which refers to: She is one of the teachers who run the club. She is the only teacher who runs a club.",
  n='rel_subj agr_head', v='agr_head x_agr_quant', e="AGREE: *the only teacher who run a club; one of the teachers who runs the club* in careful writing", m='AGU 41', t=TE7, g='not a separate EGP entry')
P('x_agr_collective', 'Collective nouns: the jury has its … / have their …', 'C1', "Uses a singular verb and its for the group as a unit and a plural verb and their for its members, keeps the two apart in one sentence, and uses a plural verb with police, people and cattle: The jury has reached its verdict. The jury are taking their seats. The police have closed the road.",
  n='plural_only', v='plural_only', e="AGREE: *The police has closed the road; The jury has taken their seats* (singular and plural mixed)", m='AGU 40, 42', t=TE7, g='B1 collective nouns')
P('x_agr_quant', 'Each of, none of, neither of; a number of / the number of; more than one; one in four', 'C1', "Knows where the singular is required, where the plural is, and where both are used: The number of applicants has fallen. A number of applicants have withdrawn. Neither of the lifts works (work). None of the luggage was lost; none of the passengers were hurt. More than one flat has been sold. One in four tenants pay late.",
  n='all_both each_every no_none', v='all_both', e="AGREE: *The number of applicants have fallen; A number of applicants has withdrawn; Each of the flats have a balcony; More than one flat have been sold; None of the luggage were lost*", m='AGU 41', t=TE7,
  g='C1 either, neither + of + determiner with plural noun')
P('x_agr_or_nor', 'X and Y: two things or one; either … or, neither … nor: the nearest noun', 'C1', "Uses a plural verb after and unless the two are one person or one idea, a singular verb after every … and …, and after or / nor makes the verb agree with the last item: My colleague and best friend is leaving / My colleague and my best friend are leaving. Every chair and table was sold. Neither the manager nor her assistants were there.",
  n='both_and agr_basic', v='x_agr_quant', e="AGREE: *Her patience and her humour makes her a good teacher; Every chair and table were sold; Neither the assistants nor the manager were there* (careful style: was)", m='AGU 41', t=TE7, g='B2 neither … nor; C1 either … or')
P('x_agr_s_nouns', 'Nouns with unexpected forms: politics is, the Netherlands is, this series is, the criteria are, a pair of glasses is', 'C1', "Uses a singular verb with subjects and activities in -s, with names and titles in the plural, a plural verb with criteria and phenomena, the same form for one or more series, species, means, and knows that data and media take both: Politics is in his blood. The Netherlands is a small country. Both series are worth watching. My glasses are broken, but this pair is new.",
  n='unc_nouns plural_only', v='plural_only', e="UNCOUNT: *The news are; Politics are a difficult subject; The Netherlands are a small country; The criteria is strict; This phenomena; This pair of glasses are new*", m='AGU 40, 42', t=TE7, g='C1 uncountable nouns')
P('x_agr_measure', 'Amounts, measurements, percentages and fractions', 'C1', "Uses a singular verb with an amount seen as one thing, a plural verb when the units are thought of separately, and makes the verb agree with the noun after a percentage or fraction: Twenty euros is too much for a sandwich. The last two winters have been mild. A third of the staff work from home; a third of the building is empty.",
  n='x_agr_complex', v='x_agr_quant', e="AGREE: *Twenty euros are too much; Six kilometres are a long walk; A third of the flats is empty*", m='AGU 42', t=TE7, g='not a separate EGP entry')
P('x_agr_there', "There is / are with plurals; there's in speech", 'C1', "Makes be agree with the noun that follows, knows the informal There's + plural and avoids it in writing: There are several reasons for the delay.",
  n='there_is there_it_prep', v='there_is', e="AGREE: *There is several reasons* in an essay; *There are a lot of noise; There's two messages for you* in a formal email", m='AGU 41, 95', t=TE7, g='C1 question tags with there + be')

AREA('C1 · 8 Prepositions: position and advanced patterns')
P('x_prep_whom', 'Preposition + whom / which, or the preposition at the end', 'C1', "Puts the preposition before whom or which in formal style and at the end in everyday style, never before that or who, and keeps a phrasal verb together: the colleagues with whom she shares an office / the colleagues she shares an office with; a mistake I came across.",
  n='rel_prep', v='rel_prep', e="REL-ORDER: *the charity to that he left his money; the colleagues with who; the form in which I filled; the man who about I told you*", m='AGU 55', t=TE8N,
  g='B2 relative clauses: pronoun + preposition; C1 prepositions: formal', s='Gold C1 reference, Prepositions in relative clauses')
P('x_of_which', 'Of which, of whose, none / most / both of which', 'C1', "Uses noun + of which next to whose and adds a quantity before of which / of whom: a village the name of which I can't recall; three offers, none of which was acceptable; her sons, both of whom are doctors.",
  n='rel_quant x_prep_whom', v='rel_quant', e="*three offers, none of them was acceptable* (written as one sentence); *both of who; the name of that*", m='AGU 55', t=TE8N, g='C1 quantity pronouns with relative pronouns')
P('x_prep_which_fixed', 'Formal noun + preposition + which: the extent to which, the basis on which, the way in which', 'C1', "Uses the fixed formal combinations: The report shows the extent to which prices have risen. Nobody explained the basis on which the fee was set.",
  n='x_prep_whom', v='x_prep_whom rel_what', e="REL-ORDER: *the extent which prices have risen; the extent to that; the basis on what the fee was set; the way how it works*", m='AGU 55 (these phrases are not in the unit text read)', t=TE8, g='C1 prepositions: formal')
P('x_prep_passive', 'The preposition stays in the passive: looked into, dealt with, accused of, objected to by', 'C1', "Keeps the preposition of the verb after the passive form, also next to by: The complaint is being looked into. He was accused of lying. The plan was objected to by two members.",
  n='pas_perf dep_verb rv_prep_ing', v='pas_by', e="DEP-PREP: *The complaint is being looked; The matter has been dealt; He was accused for lying; The plan was objected by two members*", m='not in the AGU units read', t=TE8,
  g='B2 prepositional verb, stranded preposition')
P('x_prep_inf', 'A preposition at the end of an infinitive: nobody to talk to, easy to work with', 'C1', "Ends an infinitive clause with the preposition after a noun, a pronoun or an adjective, without repeating the object, and knows the formal form with which: She has nobody to talk to. This phone is easy to work with. We need a room in which to work.",
  n='vp_adj_to q_prep_end indef_adj', v='x_prep_whom', e="DEP-PREP: *She has nobody to talk; We need a bigger table to work; This phone is easy to work with it; a room which to work in*", m='not in the AGU units read', t=TE8,
  g='A2-B1 preposition stranding')
P('x_prep_multi', 'Multi-word prepositions: with a view to, in the event of, by means of, regardless of, with regard to', 'C1', "Uses the formal prepositions of several words with a noun or -ing, also where to is a preposition: The road was closed with a view to repairing the bridge. In the event of rain, the concert moves indoors. Regardless of the cost, …",
  n='vp_to_ing because_of', v='purpose_b2 because_of', e="*with a view to repair the bridge; in the event of it rains; regardless the cost; in regard of your letter; by the means of*", m='AGU 80, 81 (titles seen, text not read)', t=TE8,
  g='B2 complex prepositions; C1 prepositions: formal')
P('x_prep_verb', 'One verb, two prepositions, two meanings; verb + object + preposition', 'C1', "Separates hear of / about / from, think of / about, throw to / at, care for / about, and uses the pattern with an object: The rain prevented us from leaving. They blamed the delay on the weather.",
  n='dep_verb rv_prep_ing', v='dep_verb', e="DEP-PREP: *I've never heard about this writer* (= of); *He threw the keys at me* meant kindly; *prevented us to leave; blamed me of the delay*", m='AGU 92 (title seen, text not read)', t=TE8N,
  g='B2 verb + adverb + preposition; C2 phrasal-prepositional verbs with two objects')
P('x_prep_noun', 'Prepositions after nouns; noun + preposition + -ing or noun + to', 'C1', "Uses the preposition the noun requires and the right verb form after it: her talent for explaining, the advantage of living centrally, an attempt to escape, little hope of winning.",
  n='noun_prep vp_prep_ing', v='noun_prep', e="DEP-PREP: *the advantage to live centrally; an attempt of escaping; her talent in to explain; little hope to win*", m='AGU 93 (title seen, text not read)', t=TE8N, g='B1 noun + prepositional phrases')
P('x_prep_fact', 'After a preposition: -ing, a wh-clause or the fact that, never a bare that-clause', 'C1', "Completes a preposition correctly: despite the fact that tickets were cheap; I'm curious about how it works; everything depends on whether she signs.",
  n='contrast_b1 iq_whether vp_prep_ing', v='contrast_b1', e="CONTRAST: *despite that tickets were cheap; curious about that it works; depends on if she signs; because of the tickets were cheap*", m='AGU 86 (if and whether: title seen); the rest from memory', t=TE8N,
  g='B2 preposition + wh- word')
P('x_prep_except', 'Exception and alternative: apart from, except for, other than, in place of, besides, but for', 'C1', "Chooses the word for 'not including', 'in addition to' and 'without': Everyone voted except (for) the chairman. Nobody other than the owner has a key. Apart from Latvian, he speaks German. But for the delay, we would have caught the ferry.",
  n='c3 dep_verb', v='c_inv c_alt', e="*Except Latvian, he speaks German* meaning in addition; *apart of; other from the owner; but the delay we would have caught it*", m='AGU 91 (title seen, text not read)', t=TE8 + ' (besides and but for are not on the page)',
  g='B2 complex prepositions; C1 prepositions: formal')

AREA('C1 · 9 Advanced participle clauses')
P('x_part_subject', 'The subject of a participle clause: the same as in the main clause', 'C1', "Writes participle clauses whose understood subject is the subject of the main clause and repairs those where it is not: Opening the envelope, she found two tickets.",
  n='part_adv', v='part_adv', e="*Opening the envelope, two tickets fell out; Having paid the bill, the waiter brought our coats; Walking home, it started to rain*", m='AGU 58', t=TE9, g='B2 -ing clause; C1 non-finite clauses',
  s='Gold C1 reference, Participle clauses')
P('x_part_ed', 'Past participle clauses for reason and condition: Built in the 1930s, …; Stored in a dry place, …', 'C1', "Starts a sentence with a passive participle: Built in the 1930s, the bridge is still in use. Stored in a dry place, the seeds keep for years. Asked about the delay, the minister gave no answer.",
  n='part_reduced part_adv pas_past', v='part_adv', e="*Building in the 1930s, the bridge is still in use; Asking about the delay, the minister gave no answer* (he was asked)", m='AGU 58', t=TE9,
  g='C1 non-finite with -ed clauses, focus')
P('x_part_having', 'Having done or doing; Having been done; Not knowing', 'C1', "Uses having + third form when the first action is complete or causes the second, the passive Having been …, and puts not before the participle: Having missed the last bus, we walked home. Having been warned about the traffic, they left early. Not knowing the area, I asked for directions.",
  n='part_adv vp_complex', v='part_adv', e="*Having warned about the traffic, they left early* (they were warned); *Knowing not the area; Missing the last bus an hour earlier, we walked home*", m='AGU 58', t=TE9,
  g='C1 not + -ing clause; C2 non-finite perfect clauses', s='Gold C1 reference, Participle clauses')
P('x_part_own', 'Absolute clauses: a participle clause with its own subject', 'C1', "Gives the clause a subject of its own in formal style, with an -ing form, a third form or having + third form: The weather being fine, we ate outside. The bridge closed for repairs, traffic went through the village. The last bus having gone, we walked. Weather permitting, the match starts at three.",
  n='x_part_subject x_part_having', v='x_part_subject x_part_with', e="*Being the weather fine, we ate outside; The weather been fine; The last bus having went*", m='AGU 58', t=TE9, g='C1 non-finite clauses')
P('x_part_with', 'With + noun + participle: With prices going up, …; With the windows shut, …', 'C1', "Describes the circumstances with with, a noun and an -ing form (active, in progress), a third form (passive, a state) or having + third form (completed before): With prices going up, people are spending less. With the windows shut, the room was stuffy.",
  n='x_part_own', v='x_part_own because_of', e="*With prices go up; With going up, people are spending less* (no subject); *With the windows shutting, the room was stuffy* (a state needs shut)", m='AGU 59', t=TE9, g='C1 non-finite clauses')
P('x_part_there', 'There being …, There having been …', 'C1', "Says that something exists or is missing as the reason for the main clause: There being no questions, the chair closed the meeting. There having been two break-ins, the shop fitted an alarm.",
  n='x_part_own there_it_prep', v='x_part_own', e="*Being there no questions; There having no questions; It being no questions, the chair closed the meeting*", m='not in the AGU units read', t=TE9, g='not a separate EGP entry')
P('x_part_comment', 'Comment phrases: Generally speaking, Judging by …, Considering …, Strictly speaking', 'C1', "Comments on the whole sentence with a fixed participle phrase, which does not need the subject of the main clause: Judging by the queue, the film is popular. Strictly speaking, the ticket is not valid.",
  n='part_adv', v='x_part_subject', e="*Generally spoken; Judged by the queue, the film is popular; Speaking general*; takes *Judging by the queue, the film …* for a participle with the wrong subject", m='not in the AGU units read', t=TE9, g='B1 discourse markers: adverbs, stance')
P('x_part_result', 'An -ing clause after the main clause for its result', 'C1', "Adds the direct consequence of the main clause: The river burst its banks, flooding the lower streets. The lift broke down, forcing everyone to use the stairs.",
  n='part_adv rel_which_all', v='rel_which_all', e="*The river burst its banks, flooded the lower streets; …, what flooded the lower streets; …, having flooded the lower streets*", m='AGU 58 (the result use is not in the unit text read)', t=TE9, g='B2 -ing clause')
P('x_part_prep', 'On hearing, in trying, by booking, since changing, without locking', 'C1', "Chooses the preposition by meaning: on = when, in = as a result of doing, by = the method, without = a second action that does not happen: On hearing the alarm, leave the building. By booking early, we saved forty euros.",
  n='vp_prep_ing part_adv', v='vp_prep_ing', e="*On hear the alarm; By to book early; In booking early, we saved forty euros* (the method needs by); *Since changed jobs, I've slept better*", m='AGU 59', t=TE9,
  g='B1-B2 non-finite with -ing', s='Gold C1 reference, Other uses of participles')
P('x_part_conj', 'Conjunction + participle or adjective: when asked, once opened, if in doubt, though exhausted', 'C1', "Shortens a clause after when, while, if, although, once, unless: When asked for his name, he said nothing. Keep refrigerated once opened. Though exhausted, they kept walking.",
  n='part_adv contrast_b1', v='part_adv', e="*When asking for his name, he said nothing* (he was asked); *If it possible; Though being exhausted they kept walking*", m='AGU 59', t=TE9,
  g='C1 non-finite after if; C2 non-finite after although, though')
P('x_part_rel', 'Participle or relative clause after a noun: where the short form is not possible', 'C1', "Shortens a relative clause for an action in progress, a state or a passive (the passengers waiting at gate 12, anyone wishing to speak, the candidates being interviewed) and keeps the full clause for a single finished action (the woman who rang this morning).",
  n='part_reduced', v='part_reduced', e="*The woman ringing this morning left a message; the candidates interviewing today* for those being interviewed", m='from memory: the unit is not in the uploaded text', t=TE9 + ' (this point is not on the page)',
  g='B2 subordinated: non-finite with -ing; C1 passives: non-finite clauses')

AREA('C1 · 10 Advanced word order')
P('x_inv_neg', 'Inversion after negative and restrictive adverbials: the full set', 'C1', "Inverts the subject and the helping verb, adding do for a simple tense, after seldom, rarely, hardly … when, no sooner … than, not only, little, under no circumstances, only by …: Seldom have we had such a wet June. Not only did she win, she broke the record. At no time did anyone mention the price.",
  n='neg_inversion', v='neg_inversion', e="*Seldom we have had; Not only she won; No sooner we had arrived when; Under no circumstances you should leave the door open; Little they knew*", m='AGU 100', t=TE10,
  g='C1 not only … but also with inversion; C2 inversion with hardly … when', s='Gold C1 reference, Emphasis with inversion (negative adverbs; restrictive words and expressions)')
P('x_inv_main', 'Only when … / Not until … : inversion in the main clause', 'C1', "Leaves the first clause in normal order and inverts the second: Not until the guests had gone did we notice the stain. Only when the rain stops can we start.",
  n='x_inv_neg fut_time_clause', v='x_inv_neg', e="*Not until had the guests gone we noticed the stain; Only when the rain stops we can start*", m='AGU 100', t=TE10, g='C2 present simple: inversion with only when')
P('x_inv_so', 'So … that, Such … that, nor / neither at the start', 'C1', "Emphasises with So + adjective or Such + be and adds a negative with nor: So loud was the music that we couldn't talk. So fast did the queue grow that the doors opened early. Such was the demand that the site crashed. She didn't reply, nor did she return my call.",
  n='so_that so_neither x_inv_neg', v='so_that', e="*So loud the music was that; Such the demand was that; nor she returned my call; neither she did*", m='AGU 100', t=TE10, g='C2 negative clause + nor, focus')
P('x_inv_cond', 'Had …, Were … to, Should …; but for, had it not been for', 'C1', "Produces the formal conditionals without if in transformations, with the uncontracted negative, and the alternatives with but for: Had it not been for the fog, the flight would have landed on time. Were the factory to close, the town would lose 300 jobs.",
  n='c_inv x_subj_were', v='c_inv x_prep_except', e="*Hadn't we left late, we would have caught it; Were the factory close; Had it not been the fog; But for the fog the flight would land on time* (about the past)", m='AGU 99, 85', t=TE10N,
  g='C1 inverted conditional with should; C2 inverted past perfect; C2 were it not for; C2 had it not been for', s='Gold C1 reference, Conditionals: formal style')
P('x_inv_place', 'Here comes …, Out went …, At the top of the hill stands …', 'C1', "Puts the verb before a noun subject after here / there, an adverb of direction or a place phrase, and keeps normal order with a pronoun: Here comes our taxi. Here it comes. Out went the lights.",
  n='word_order there_is', v='there_is', e="*Here comes it; Out did go the lights; Here our taxi comes* said as the announcement", m='AGU 99', t=TE10, g='B1 fronting, adverbs; A2 fronting, prepositional phrases')
P('x_inv_as', 'As and than + inversion in formal comparison', 'C1', "Recognises and writes inversion after as and than with a noun subject: The west of the country voted yes, as did most of the capital. City dwellers spend more on rent than do people in villages.",
  n='cmp_less so_neither', v='so_neither', e="*than do they* (no inversion with a pronoun); *as most of the capital did too* in a formal text where the inverted form is expected", m='AGU 99', t=TE10N, g='not a separate EGP entry')
P('x_cleft_adv', "Advanced cleft sentences: What he did was …, All we need is …, It was only when … that", 'C1', "Focuses an action, a single thing or a time clause: What he did was (to) resign. All we need is a signature. The reason I called was that the invoice is wrong. What happened was that the server crashed. It was only when I saw the bill that I understood.",
  n='cleft', v='cleft x_inv_main', e="*What he did was resigned; All what we need is; It was only when I saw the bill when I understood; The reason I called is because of*", m='AGU 98 (title seen, text not read)', t=TE10,
  g='C1 what cleft clause; C2 wh- cleft with how / why / where; C2 it cleft')
P('x_fronting', "Fronting an object or a clause: That offer I turned down at once", 'C1', "Moves an object or a clause to the front for contrast or to link with what was said, with normal subject and verb order after it: That offer I turned down at once. The first flat we liked; the second we couldn't afford.",
  n='cleft word_order', v='x_cleft_adv x_inv_neg', e="*That offer I turned it down; That offer did I turn down at once* (no inversion here)", m='not in the AGU units read', t=TE10, g='C1 fronting: fixed expressions; C2 multiple fixed expressions')
P('x_front_as', 'Fronting with as and though: Cold though it was, …; Much as I like …; Try as she might, …', 'C1', "Concedes a point formally with adjective or adverb + as / though, much as, and verb + as + subject + might: Cold though it was, we swam. Much as I like the idea, I can't afford it. Try as she might, she couldn't open it.",
  n='contrast_b1 x_fronting', v='contrast_b1 x_may_but', e="CONTRAST: *Cold though was it; Although cold it was; As much I like the idea; Try as she might, but she couldn't open it*", m='AGU 82 (the unit is not in the uploaded text)', t=TE10, g='C2 non-finite after although, though')
P('x_front_part', 'A participle or complement first, then be, then the subject: Waiting at the door was a courier', 'C1', "Starts with an -ing form, a third form or another complement of be and puts be before the subject, with agreement: Waiting at the door was a courier. Enclosed with this letter are two forms.",
  n='part_reduced x_agr_complex', v='x_inv_place x_part_ed', e="AGREE: *Enclosed with this letter is two forms; Waiting at the door a courier was*", m='not in the AGU units read', t=TE10, g='C1 non-finite with -ed clauses, focus')
P('x_adv_focus', 'Adverbs that change the meaning by their place: only, even, also; comment and viewpoint adverbs', 'C1', "Places only, even, just next to what they focus on and uses sentence adverbs in front or mid position: Only Anna signed the letter / Anna only signed the letter (she didn't write it). Frankly, I'm not surprised. Financially, it makes sense.",
  n='adv_position', v='adv_position', e="*I even didn't know his name; She has only seen him once* written where *only once* is the focus; *Financial, it makes sense*", m='AGU 74, 75, 77, 78 (titles seen, text not read)', t=TE10N,
  g='C2 adverbs: mid position, distancing')

AREA('C1 · 11 Articles: a, an, one, the and no article')
TE11 = 'Hewings AGU units "A / an and one" and "A / an, the and zero article 1-3" (teacher\'s pages, 1 December)'
P('x_art_sound', 'A or an by the sound: an MBA, a URL, an 8-hour day, a one-way street', 'C1', "Chooses a or an by the first sound, not the letter, also with letters said one by one (an MP, a UFO), words read as words (a NATO base), numbers (an 11-hour queue) and u / eu / one said /j/ or /w/ (a unique chance, a European city).",
  n='a_an', v='a_an', e="*a 8-hour shift; an URL; an European city; a MP; an one-way street*", m='AGU A / an and one', t=TE11, g='C1 indefinite article with abbreviations (not a separate EGP entry)', topic='adv_art_one')
P('x_art_one', "A / an or one: one, not two; one day; a friend of mine; twice a week", 'C1', "Uses one to stress the number or to contrast with two, one day / one evening for a time not named, and a / an in amounts and in a friend of mine (a week or two, half an hour, 3 euros a kilo).",
  n='a_an count_unc', v='x_art_sound', e="*one week or two; three times one week; I ordered a pizza, not two; a friend of mine's*", m='AGU A / an and one', t=TE11, g='B2 one for contrast; C1 a … of mine', topic='adv_art_one')
P('x_art_unique', 'The for the only one, a + adjective for one kind: the sky, a cloudless sky', 'C1', "Uses the for things there is only one of (the sky, the internet, the environment, the future, the countryside) and a / an + adjective for one kind of it (a cloudless sky, a mild climate).",
  n='the_unique a_the', v='art_general', e="*a countryside; looked up at sky; protect environment; It was the perfect, cloudless one* for one kind", m='AGU A / an, the and zero article 1', t=TE11, g='B2 the with unique nouns', topic='adv_art_gen')
P('x_art_class', 'No article in general, the + singular for a whole class: Life is short. The bicycle changed cities.', 'C1', "Leaves out the article for an idea in general (life, sound, jazz), uses the + singular for a whole class in facts and history (The printing press changed the world) and keeps the for a group we know (the jazz they played).",
  n='art_general the_unique', v='x_art_unique', e="*The life is too short; A bicycle was invented in the 19th century; A smartphone has changed the way we travel*", m='AGU A / an, the and zero article 2', t=TE11, g='C1 the + singular for a class', topic='adv_art_gen')
P('x_art_countable', 'Nouns that are both: coffee / a coffee, fear / a fear of, experience / an experience', 'C1', "Uses no article for the substance or the idea in general and a / an for one cup, one event or one kind: I don't drink coffee / Would you like a coffee? He has a fear of deep water; an excellent knowledge of.",
  n='count_unc art_general', v='x_art_class', e="*Experience I had in Japan changed my life; full of the iron; two coffee*", m='AGU A / an, the and zero article 3', t=TE11, g='B2 countable and uncountable uses of one noun', topic='adv_art_gen')
P('x_art_jobs', 'Jobs and roles: a nurse, head of sales, the role of team leader', 'C1', "Uses a / an with a job, and the or no article for the only person in a role, after be, appoint, elect and after the role / post / position of.",
  n='a_an', v='x_art_people', e="*appointed a head of the company; the position of the Head of Marketing; She's project manager* (one of many)", m='AGU A / an, the and zero article 3', t=TE11, g='C1 no article with unique roles', topic='adv_art_names')
P('x_art_people', 'Names with the and a: the Johnsons, a Picasso, a Mr Brown, the late …, this guy', 'C1', "Uses the for a whole family, for one of two people with one name, for the famous one and with a description before a name; a for someone we do not know, someone like a famous person, a product or a work of art; this for someone new in a story.",
  n='art_names sup', v='x_art_jobs', e="*Smiths have invited us; bought Ford Focus; Late Queen Elizabeth; There's the Ms Clark at reception*", m='AGU A / an, the and zero article 3', t=TE11, g='C1 articles with proper nouns', topic='adv_art_names')
P('x_art_days', 'Days, holidays, seasons: on Monday, a Monday, the Monday after; in (the) summer of 2015; It was a winter …', 'C1', "Leaves out the article with days, months and holidays, uses a for one not named and the for a particular one (the Tuesday after Easter, the summer of 2015, in the New Year), and a + time + description for a special time.",
  n='prep_time a_the', v='x_art_daytime', e="*in the January; at the Easter; in spring of 1990; It was the Christmas to remember*", m='AGU A / an, the and zero article 3', t=TE11, g='C1 articles with time expressions', topic='adv_art_time')
P('x_art_daytime', 'Times of day: at midnight, by noon, all morning, a long morning', 'C1', "Uses no article with at night, at midnight, by noon, all morning, the with in the morning and by the afternoon, and a + adjective for one morning or day compared with others (a terrible morning).",
  n='prep_time', v='x_art_days', e="*at the midnight; I waited the whole morning* (fine) next to *all the morning*; *I've had terrible morning*", m='AGU A / an, the and zero article 3', t=TE11, g='C1 articles with time expressions', topic='adv_art_time')
P('x_art_transport', 'By bus, by email or on the bus, in my car, the 7:40 train', 'C1', "Uses by with no article for a way of travelling or sending (by car, by post, by email) and an article or possessive with on, in, take and a particular one (in my car, the 7:40 train).",
  n='art_places', v='x_art_days', e="*by the train; by his car; send it by the post*", m='AGU A / an, the and zero article 3', t=TE11, g='B1 by + transport; C1 contrast with a particular vehicle', topic='adv_art_time')

STRANDS = {
 'C1 · 11 Articles: a, an, one, the and no article': ('Hewings AGU units A / an and one; A / an, the and zero article 1-3 (teacher\'s pages, 1 December)',
   "choose a / an / one / the / no article in a gap; which sentence has a mistake? (three correct ones); correct the sentence; word bank with one article per gap; put the words in order; match a sentence with its meaning"),
 'C1 · 1 Advanced present simple and continuous': ('test-english page seen (explanation, chart, exercises 1 and 3); AGU units 1-2 read; Gold C1 unit 1 read',
   "two correct sentences, and the learner picks the one that fits a described situation (politeness, annoyance, a headline, a commentary, a temporary state); one verb used twice, simple in one sentence and continuous in the other; a verb list where the continuous is used wherever it is possible; rewriting a request in a more polite form"),
 'C1 · 2 Advanced past simple, past continuous and past perfect': ('test-english page seen in part (the lower half of the explanation and exercise 1); AGU units 4-5 read (unit 7 not in the uploaded text); Gold C1 unit 2 read',
   "a gap with three real forms and the intended meaning named in brackets (politeness, irritation, an unreal present, a cause of a past state); choose one or both forms; a paragraph with six verbs to put in the past simple, continuous or perfect; find the three tense mistakes in a short story"),
 'C1 · 3 The perfect tenses: forms and uses': ('test-english page seen (explanation in full, exercise 2); AGU units 3 and 6 read; Gold C1 unit 1 read',
   "a typed gap with the verb in brackets across all six perfect tenses, with the continuous to be used wherever it is possible; pairs of correct sentences with different meanings, with the question when each is said; key-word transformation into a perfect infinitive or -ing form; completion of since- and time-clauses"),
 'C1 · 4 Advanced modals: will, would, should': ('test-english page seen (will, would: chart, will in full, would in part; should in full; no exercises seen); AGU units 16 and 39 read; Gold C1 modal section read',
   "what does the speaker mean? with four meanings to choose from (habit, criticism, assumption, refusal, expectation); key-word transformation (*I'm sure they have heard* → *will*); find the sentence where *will / would* is not possible; choose the more formal of two correct sentences"),
 'C1 · 5 Advanced modals: can / be able to, may / might': ('test-english page seen (explanation, both charts, exercise 1); AGU units 15 and 17 read; Gold C1 modal section read',
   "a gap with several modal forms where the learner chooses the most natural one for the situation; choose can / could / be able to / be allowed to where one, two or all fit; key-word transformation (*Although the flat is small …* → *may*); correct or not, with a reason"),
 'C1 · 6 The subjunctive: present and past': ('test-english page seen (explanation, chart, exercise 1); AGU unit 39 read (unit 85 by title); Gold C1 Hypothetical meaning read',
   "a choice of three forms where the base form is the answer (*brings / bring / bringing*); rewrite in formal style (*They said the director must resign* → *They demanded that …*); choose the most formal of three correct sentences; key-word transformation with *rather, wish, were to*; a typed gap with the verb in brackets where only the base form is accepted"),
 'C1 · 7 Subject-verb agreement: advanced rules': ('test-english page seen (explanation and chart in full; no exercises seen); AGU units 40-42 read',
   "choose singular, plural or both; find the agreement mistakes in a formal paragraph (four in eight lines); a typed gap with be / have / do in the right form"),
 'C1 · 8 Prepositions: position and advanced patterns': ('test-english page seen in part (from the formal patterns with which to the end: passive, infinitive and multi-word prepositions; the first part and the exercises not seen); AGU unit 55 read (units 89-93 by title); Gold C1 relative clause section read',
   "active → passive with the preposition kept (*They are looking into it* → *It is being …*); correct the sentence by removing or adding one word (*easy to work with it*); rewrite informal → formal (*the people I work with* → *with whom*) and back; key-word transformation; one word in each gap in a longer text; choose the preposition that gives the meaning in brackets"),
 'C1 · 9 Advanced participle clauses': ('test-english page seen (explanation and both charts in full, exercise 2); AGU units 58-59 read; Gold C1 Participle clauses read',
   "a gap at the start of the sentence with four participle forms that differ in voice and time (active, passive, perfect, with its own subject); join two sentences with a participle clause (the start is given); which sentence has a mistake? (one sentence where the participle has the wrong subject among three correct ones); rewrite the clause in full (*Built in …* → *Because it was built …*)"),
 'C1 · 10 Advanced word order': ('test-english page seen (explanation and chart in full; no exercises seen); AGU units 99-100 read (unit 98 by title); Gold C1 Emphasis with inversion and Conditionals: formal style read',
   "rewrite a neutral sentence with the fronted or inverted start given (*Not until …*, *Had …*, *What …*, *Cold though …*); key-word transformation; put the words in order with one natural order; choose the sentence that emphasises the part in brackets; find the mistake in formal sentences"),
}

# The first C1 topic in the app (teacher, 22 November): direction 1 is served as "Advanced present simple and continuous"
from lib import POINTS as _ALL
for _p in _ALL:
    if _p["area"].startswith("C1 · 1 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_present"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 2 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_past"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 3 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_perfect"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 4 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_will"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 5 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_can"]
    if _p["area"].startswith("C1 · 6 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_subj"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 7 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_agree"]
    if _p["area"].startswith("C1 · 8 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_prep"]
for _p in _ALL:
    if _p["area"].startswith("C1 · 9 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_part"]
    if _p["area"].startswith("C1 · 10 ") and _p["topics"] == ["new"]: _p["topics"] = ["adv_order"]
