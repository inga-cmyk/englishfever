<?php
// Advent calendar (teacher, 29 November): 1-24 December, one door a day opens after one task.
// Edit the texts here; keep the keys. type: avatar | tip | words | quiz | idiom | challenge | fact
// 'art' = the picture on the card (assets/app.js ADV_ART); 'avatar' = the winter avatar the door gives (must be in Auth::AVATAR_WINTER). 'link' = a button: reminder | goal | cando
// quiz: three questions, each [question, [options], index of the right one]. Texts in easy English, with Latvian (lv). **bold** = the new word or phrase, *italics* = an example sentence.
return [
    1 => ['type' => 'avatar', 'avatar' => 'snowman', 'title' => 'A snowman for you',
        'en' => 'Welcome to the Advent calendar! One task a day opens one door. Today: a new winter avatar.',
        'lv' => 'Laipni lūdzam adventes kalendārā! Viens uzdevums dienā atver vienu durtiņu. Šodien: jauns ziemas avatars.'],
    2 => ['type' => 'fact', 'art' => 'pudding', 'title' => 'Britain: Stir-up Sunday',
        'en' => 'In Britain, families make the **Christmas pudding** five weeks before Christmas. Everyone in the family **stirs** it once and makes a **wish**.',
        'lv' => 'Lielbritānijā ģimenes gatavo **Christmas pudding** (Ziemassvētku pudiņu) piecas nedēļas pirms svētkiem. Katrs ģimenes loceklis to vienreiz apmaisa (**stirs**) un iedomājas vēlēšanos (**wish**).'],
    3 => ['type' => 'fact', 'art' => 'chair', 'title' => 'Poland: a place for a guest',
        'en' => 'On Christmas Eve, Polish families **lay** one extra **place** at the table. It is for an **unexpected guest**.',
        'lv' => 'Ziemassvētku vakarā Polijas ģimenes klāj (**lay**) galdu vienam cilvēkam vairāk (one extra **place**). Tā vieta ir negaidītam viesim (**unexpected guest**).'],
    4 => ['type' => 'fact', 'art' => 'oldtree', 'title' => 'Riga: the first Christmas tree?',
        'en' => 'In **1510**, people in Riga **decorated** a Christmas tree in the town square. Riga and Tallinn both **claim** to have the first Christmas tree in the world.',
        'lv' => '1510. gadā Rīgā laukumā izrotāja (**decorated**) Ziemassvētku egli. Gan Rīga, gan Tallina apgalvo (**claim**), ka tieši tur bijusi pasaulē pirmā Ziemassvētku egle.'],
    5 => ['type' => 'quiz', 'art' => 'bells', 'title' => 'Christmas quiz: at, on, in',
        'en' => '**At**, **on** or **in**? Three small words, and English uses them for time too.', 'lv' => '**At**, **on** vai **in**? Trīs mazi vārdi, un angļu valodā tos lieto arī laikam.',
        'ask' => 'Which word is right?', 'ask_lv' => 'Kurš vārds ir pareizs?',
        'quiz' => [
            ['What do you do ___ Christmas?', ['at', 'on', 'in'], 0],
            ['We open presents ___ Christmas Day.', ['at', 'on', 'in'], 1],
            ['It often snows ___ December.', ['at', 'on', 'in'], 2],
        ]],
    // 6, 9, 13, 18, 22: an avatar door (9 and 13 with their custom; teacher, 6 December); each learner gets the five winter avatars in their own random order (teacher, 6 December; Advent::AVATAR_DAYS)
    6 => ['type' => 'avatar', 'title' => 'A winter avatar for you',
        'en' => "Happy St Nicholas' Day! A {avatar} joins your avatars.",
        'lv' => 'Priecīgu Svētā Nikolaja dienu! Tavos avataros ienāk {avatar_lv}.'],
    7 => ['type' => 'fact', 'art' => 'log', 'title' => 'Latvia: the Christmas log',
        'en' => 'In Latvia, people **drag** a big **log** around the house and then **burn** it. The log takes away all the bad things of the old year.',
        'lv' => 'Latvijā velk (**drag**) bluķi (**log**) apkārt mājai un pēc tam to sadedzina (**burn**). Bluķis aiznes visu vecā gada nelaimi.'],
    8 => ['type' => 'idiom', 'art' => 'snowedunder', 'title' => 'Idiom',
        'en' => '**to be snowed under (with work)** – to have too much work
*I\'m **snowed under** this week, but I still practise for five minutes a day.*',
        'lv' => '**to be snowed under (with work)** – būt pārslogotam ar darbu
*I\'m **snowed under** this week, but I still practise for five minutes a day.* – Šonedēļ esmu pārslogots, bet piecas minūtes dienā tomēr trenējos.',
        'ask' => 'Choose the right answer.', 'ask_lv' => 'Izvēlies pareizo atbildi.',
        'quiz' => [
            ['When you are snowed under, you…', ['feel cold', 'are very busy', 'stay at home because of snow'], 1],
            ['Who is snowed under?', ['Anna is skiing in the Alps.', 'Mark has nothing to do today.', 'Linda has 60 emails to answer today.'], 2],
        ]],
    9 => ['type' => 'fact', 'art' => 'shoe', 'title' => 'Iceland: the Yule Lads',
        'en' => 'In Iceland, 13 **Yule Lads** visit children before Christmas. Good children find a small gift in a shoe on the **windowsill**. **Naughty** children find a **potato**!',
        'lv' => 'Islandē pirms Ziemassvētkiem bērnus apciemo 13 **Yule Lads** (Ziemassvētku puiši). Labi bērni atrod mazu dāvanu kurpē uz palodzes (**windowsill**). Nerātni (**naughty**) bērni atrod kartupeli (**potato**)!'],
    10 => ['type' => 'poem', 'art' => 'tree', 'title' => 'A Christmas poem',
        'ask' => 'Drag the last word of each line into the poem. Then read it out loud.',
        'ask_lv' => 'Ievelc katras rindiņas pēdējo vārdu dzejolī. Pēc tam nolasi to skaļi.',
        'poem' => ["Snowflakes falling soft and ___,\nChristmas trees are shining ___,\nWarmest wishes sent your ___,\nFor a joyful ___!",
            ['way', 'night', 'white', 'holiday', 'cold', 'bright'],
            ['white', 'bright', 'way', 'holiday']]],
    11 => ['type' => 'fact', 'art' => 'cracker', 'title' => 'Christmas crackers',
        'en' => 'In the UK people pull **Christmas crackers** at dinner. Inside: a paper crown, a small toy and a very bad joke.',
        'lv' => 'Lielbritānijā pie Ziemassvētku vakariņām plēš **Christmas crackers** – lielas papīra "konfektes", ko divi cilvēki velk aiz abiem galiem, līdz tās ar blīkšķi pārplīst. Iekšā ir papīra kronis, maza rotaļlieta un ļoti slikts joks.',
        'ask' => 'Choose the answer to each joke.', 'ask_lv' => 'Izvēlies katra joka atbildi.',
        'after' => '*Sandy Claws* sounds like *Santa Claus*. *Hoes* (= digs with a garden tool) sounds like *ho, ho, ho*.',
        'after_lv' => '*Sandy Claws* (smilšainas ķepas) skan kā *Santa Claus*. *Hoes* (= rok ar kapli) skan kā *ho, ho, ho*.',
        'quiz' => [
            ['Why is Santa so good at karate?', ['Sandy Claws!', 'Because he has a black belt.', 'He hoes, hoes, hoes!'], 1],
            ['What do you call a cat on the beach at Christmas?', ['Sandy Claws!', 'He hoes, hoes, hoes!', 'Because he has a black belt.'], 0],
            ['What does Santa do in his garden?', ['Because he has a black belt.', 'Sandy Claws!', 'He hoes, hoes, hoes!'], 2],
        ]],
    12 => ['type' => 'quiz', 'art' => 'wreath', 'title' => 'Halfway there! Christmas words',
        'en' => 'Twelve doors open! You are halfway to Christmas.',
        'lv' => 'Divpadsmit durtiņas atvērtas! Līdz Ziemassvētkiem ir palicis pusceļš.',
        'ask' => 'Which Christmas word is right?', 'ask_lv' => 'Kurš Ziemassvētku vārds der?',
        'pics' => [['wreath', 'a wreath', 'vainags'], ['stocking', 'a stocking', 'zeķe dāvanām'], ['tinsel', 'tinsel', 'spīdīga virtene']],   // pictures of the three words (teacher, 14 December)
        'quiz' => [
            ['On the front door we hang a round ___ of green leaves.', ['stocking', 'wreath', 'tinsel'], 1],
            ['Children hang a ___ by the fireplace for small presents.', ['stocking', 'tinsel', 'wreath'], 0],
            ['We put shiny ___ on the Christmas tree.', ['wreaths', 'stockings', 'tinsel'], 2],
        ]],
    13 => ['type' => 'fact', 'art' => 'lucia', 'title' => 'Sweden: St Lucy\'s Day',
        'en' => 'On **13 December**, Sweden celebrates **St Lucy\'s Day**. A girl in a white dress wears a **crown** of **candles** and brings **saffron buns** to her family.',
        'lv' => '13. decembrī Zviedrijā svin **St Lucy\'s Day** (Svētās Lūcijas dienu). Meitene baltā kleitā ar sveču (**candles**) vainagu (**crown**) galvā atnes ģimenei safrāna maizītes (**saffron buns**).'],
    14 => ['type' => 'words', 'art' => 'gift', 'title' => 'Words: wrap',
        'en' => '**wrap** a present – put paper around it
**unwrap** – take the paper off
**wrapping paper**
**gift-wrapped** – already in nice paper',
        'lv' => '**wrap** a present – iesaiņot dāvanu
**unwrap** – izsaiņot
**wrapping paper** – dāvanu papīrs
**gift-wrapped** – jau skaisti iesaiņots',
        'quiz' => [
            ['Don\'t ___ your present before Christmas morning!', ['wrap', 'unwrap', 'gift-wrap'], 1],
            ['Can you help me ___ these presents? I need more paper.', ['wrap', 'unwrap', 'open'], 0],
            ['The shop gave me the present already ___.', ['unwrapped', 'wrapping', 'gift-wrapped'], 2],
        ]],
    15 => ['type' => 'words', 'art' => 'stocking', 'title' => 'Christmas words',
        'en' => "**Christmas Eve** – 24 December\n**Boxing Day** – 26 December, a holiday in the UK\n**stocking** – a big sock for small presents\n**mince pie** – a small sweet pie with dried fruit",
        'lv' => "**Christmas Eve** – Ziemassvētku vakars (24. decembris)\n**Boxing Day** – 26. decembris, brīvdiena Lielbritānijā\n**stocking** – liela zeķe mazām dāvanām\n**mince pie** – mazs saldais pīrādziņš ar žāvētiem augļiem",
        'ask' => 'Choose the right word.', 'ask_lv' => 'Izvēlies pareizo vārdu.',
        'quiz' => [
            ['24 December is ___.', ['Boxing Day', 'Christmas Eve', 'Christmas Day'], 1],
            ['A ___ is a small sweet pie with dried fruit.', ['mince pie', 'stocking', 'Christmas pudding'], 0],
            ['26 December, a holiday in the UK, is ___.', ['Christmas Eve', 'Christmas Day', 'Boxing Day'], 2],
        ]],
    16 => ['type' => 'poem', 'art' => 'greeting', 'title' => 'A winter poem',
        'ask' => 'Drag the words into the poem. Then read it out loud by the Christmas tree.',
        'ask_lv' => 'Ievelc vārdus dzejolī. Pēc tam nolasi to skaļi pie eglītes.',
        'poem' => ["The ___ is falling, soft and white,\nthe ___ are shining in the night.\nWe hang the lights upon the ___\nand wrap a ___ for you and me.",
            ['tree', 'sun', 'snow', 'present', 'stars', 'rain'],
            ['snow', 'stars', 'tree', 'present']]],
    17 => ['type' => 'fact', 'art' => 'peas', 'title' => 'Latvia: grey peas',
        'en' => 'In Latvia, people eat **grey peas** at Christmas. An old **belief** says: if you eat them, you will not **cry** in the new year.',
        'lv' => 'Latvijā Ziemassvētkos ēd pelēkos zirņus (**grey peas**). Sens ticējums (**belief**) vēsta: ja tos apēd, jaunajā gadā nebūs jāraud (**cry**).'],
    18 => ['type' => 'avatar', 'title' => 'A winter friend',
        'en' => 'A {avatar} joins your avatars.',
        'lv' => 'Tavos avataros ienāk {avatar_lv}.'],
    19 => ['type' => 'idiom', 'art' => 'mugs', 'title' => 'Idiom',
        'en' => '**the more, the merrier** – more people make it more fun
*Can I bring a friend? – Of course, **the more, the merrier**!*',
        'lv' => '**the more, the merrier** – jo vairāk, jo jautrāk
*Can I bring a friend? – Of course, **the more, the merrier**!* – Vai drīkstu atvest draugu? Protams, jo vairāk, jo jautrāk!',
        'quiz' => [
            ['"Can I bring my sister to the party?" "Of course, ___!"', ['the sooner, the better', 'the more, the merrier', 'the bigger, the better'], 1],
            ['Who says "the more, the merrier"?', ['The host, when more people want to come.', 'A guest who is leaving early.', 'A person who wants to be alone.'], 0],
        ]],
    20 => ['type' => 'poem', 'art' => 'letter', 'title' => 'A Christmas card',
        'ask' => 'Drag the words into the Christmas card.',
        'ask_lv' => 'Ievelc vārdus Ziemassvētku kartītē.',
        'poem' => ["Dear Anna,\n___ Christmas and a Happy New ___!\nI hope you get lots of ___.\nLove, Tom",
            ['Day', 'Merry', 'snow', 'Year', 'Merrily', 'presents'],
            ['Merry', 'Year', 'presents']]],
    21 => ['type' => 'fact', 'art' => 'solstice', 'title' => 'The shortest day',
        'en' => "21 December is the **winter solstice**: the shortest day of the year. After this day, the days get longer.\n*In Riga the **sunrise** is at about 9:00 and the **sunset** at about 15:45, so we get less than seven hours of **daylight**.*",
        'lv' => "21. decembris ir **winter solstice** – ziemas saulgrieži, gada īsākā diena. Pēc šīs dienas dienas kļūst garākas.\n*In Riga the **sunrise** is at about 9:00 and the **sunset** at about 15:45, so we get less than seven hours of **daylight**.* – Rīgā saule lec ap 9:00 un riet ap 15:45, tātad dienasgaismas ir mazāk nekā septiņas stundas.",
        'quiz' => [
            ['The sun goes down at about 15:45. That is the ___.', ['sunrise', 'sunset', 'daylight'], 1],
            ['The sun comes up at about 9:00. That is the ___.', ['sunrise', 'daylight', 'sunset'], 0],
            ['We get less than seven hours of ___.', ['sunset', 'sunrise', 'daylight'], 2],
        ]],
    22 => ['type' => 'avatar', 'title' => 'The last winter avatar',
        'en' => 'A {avatar} joins your avatars. A question for you: what can you do now that you could not do in September? Write one sentence for yourself.',
        'lv' => 'Tavos avataros ienāk {avatar_lv}. Jautājums tev: ko tu tagad proti, ko septembrī vēl neprati? Uzraksti sev vienu teikumu.'],
    23 => ['type' => 'rhyme', 'art' => 'tree', 'title' => 'A rhyme for the Christmas tree',
        'en' => "An old English Christmas rhyme. Learn it and say it by the tree!\n*Christmas is coming, the **geese** are getting fat,*\n*Please put a **penny** in the old man's hat.*\n*If you haven't got a penny, a **ha'penny** will do,*\n*If you haven't got a ha'penny, then God bless you!*\n**geese** – one goose, two geese · **ha'penny** – half a penny",
        'lv' => "Sens angļu Ziemassvētku pantiņš. Iemācies un noskaiti pie eglītes!\n*Christmas is coming, the **geese** are getting fat,*\n*Please put a **penny** in the old man's hat.*\n*If you haven't got a penny, a **ha'penny** will do,*\n*If you haven't got a ha'penny, then God bless you!*\nZiemassvētki nāk, zosis kļūst treknas, lūdzu, ieliec penniju vecīša cepurē. Ja tev nav pennija, derēs puspennijs; ja nav puspennija, lai Dievs tevi svētī!\n**geese** – zosis (one goose, two geese) · **ha'penny** – puspennijs"],
    24 => ['type' => 'fact', 'art' => 'tree', 'title' => 'Christmas Eve',   // teacher, 6 December
        'en' => "In Britain, the **twelve days of Christmas** last from 25 December to 5 January. An old tradition says: eat one **mince pie** on each day for twelve happy months next year. On 5 January, **Twelfth Night**, people take down the **decorations**.\n**Merry Christmas!**",
        'lv' => "Lielbritānijā **divpadsmit Ziemassvētku dienas** ilgst no 25. decembra līdz 5. janvārim. Sena tradīcija vēsta: apēd katrā dienā vienu **mince pie**, un jaunajā gadā būs divpadsmit laimīgu mēnešu. 5. janvārī, **Twelfth Night**, noņem Ziemassvētku **rotājumus**.\n**Priecīgus Ziemassvētkus!**"],
];
