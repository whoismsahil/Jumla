/*
 * Egyptian track: the card FRONT is Egyptian Arabic; the 4th slot holds the
 * MSA equivalent (shown under the "altLabel" heading on the card back).
 */
(window.CURRICULUM = window.CURRICULUM || []).push({
  id: "egyptian",
  name: "Egyptian Arabic",
  ar: "مَصْرِي",
  code: "Dialect",
  tagline: "The Arabic of Cairo streets, films and songs",
  altLabel: "MSA · فصحى",
  units: [
    {
      id: "e01", title: "How Egyptian Sounds", ar: "أَصْوَات المَصْرِي",
      goal: "Learn the sound changes that turn MSA into Egyptian.",
      lesson: [
        ["h", "Why learn Egyptian?"],
        ["p", "Egyptian Arabic (مَصْرِي) is the most widely understood dialect in the Arab world, thanks to a century of Egyptian film, TV and music. Around 100 million people speak it natively."],
        ["h", "Four key sound shifts"],
        ["table", ["Letter", "MSA", "Egyptian", "Example"], [
          ["ج", "j", "g", "جَمِيل → gamīl"],
          ["ق", "q", "ʾ (glottal stop)", "قَلْب → ʾalb"],
          ["ث", "th", "t or s", "ثَلَاثَة → talāta"],
          ["ذ", "dh", "d or z", "ذَهَب → dahab"]
        ]],
        ["h", "Simpler grammar"],
        ["p", "No case endings, no dual verbs, and one relative pronoun (اللي). Long vowels often become ē and ō: بَيْت → bēt, يَوْم → yōm."],
        ["tip", "In this track, the card front shows Egyptian and the back shows the MSA equivalent — so you learn to map one onto the other."]
      ],
      cards: [
        ["جميل", "gamīl", "beautiful — ج becomes g", "جَمِيل · jamīl"],
        ["قلب", "ʾalb", "heart — ق becomes a glottal stop", "قَلْب · qalb"],
        ["تلاتة", "talāta", "three — ث becomes t", "ثَلَاثَة · thalātha"],
        ["دهب", "dahab", "gold — ذ becomes d", "ذَهَب · dhahab"],
        ["بيت", "bēt", "house — ay becomes ē", "بَيْت · bayt"],
        ["يوم", "yōm", "day — aw becomes ō", "يَوْم · yawm"],
        ["قهوة", "ʾahwa", "coffee", "قَهْوَة · qahwa"],
        ["جامعة", "gamʿa", "university", "جَامِعَة · jāmiʿa"],
        ["كتير", "ktīr", "a lot / many", "كَثِير · kathīr"],
        ["مصر", "maṣr", "Egypt / Cairo", "مِصْر · miṣr"],
        ["القاهرة", "il-ʾāhira", "Cairo", "الْقَاهِرَة · al-qāhira"],
        ["اللي", "illi", "who / which / that", "الَّذِي · alladhī"]
      ]
    },
    {
      id: "e02", title: "Everyday Phrases", ar: "كَلَام كُلّ يُوم",
      goal: "Chat like a local with the phrases you'll hear every day.",
      lesson: [
        ["h", "Greetings, Egyptian style"],
        ["p", "إزيك؟ (izzayyak / izzayyik) is the standard 'how are you'. Reply with الحمد لله or كويس (kwayyis, good)."],
        ["h", "The all-purpose words"],
        ["p", "Some Egyptian words do everything: تمام (fine, OK, perfect), ماشي (alright, agreed), يلا (come on, let's go), خلاص (done, enough, that's it). You'll hear each a hundred times a day."],
        ["ex", "يلا بينا!", "yalla bīna!", "let's go!"],
        ["tip", "معلش (maʿlish) means 'never mind / sorry / oh well' and is one of the most Egyptian words there is."]
      ],
      cards: [
        ["إزيك؟", "izzayyak?", "How are you? (to a man)", "كَيْفَ حَالُكَ؟"],
        ["عامل إيه؟", "ʿāmil ēh?", "How are you doing?", "كَيْفَ حَالُكَ؟"],
        ["كويس", "kwayyis", "good / fine", "جَيِّد · jayyid"],
        ["تمام", "tamām", "fine / OK / perfect"],
        ["أيوه", "aywa", "yes", "نَعَم · naʿam"],
        ["لأ", "laʾ", "no", "لَا · lā"],
        ["ماشي", "māshi", "OK / alright"],
        ["يلا", "yalla", "Let's go! / Come on!"],
        ["خلاص", "khalāṣ", "done / enough / that's it"],
        ["معلش", "maʿlish", "never mind / sorry", "لَا بَأْس · lā baʾs"],
        ["حلو", "ḥilw", "nice / sweet / good-looking", "جَمِيل · jamīl"],
        ["شوية", "shwayya", "a little", "قَلِيلًا · qalīlan"],
        ["أوي", "awi", "very", "جِدًّا · jiddan"],
        ["كده", "kida", "like this / so"],
        ["بجد؟", "bi-gadd?", "Really? / Seriously?", "حَقًّا؟ · ḥaqqan?"],
        ["مفيش مشكلة", "mafīsh mushkila", "No problem", "لَا مُشْكِلَة · lā mushkila"],
        ["ربنا يخليك", "rabbina ykhallīk", "God keep you (heartfelt thanks)"]
      ]
    },
    {
      id: "e03", title: "Egyptian Verbs", ar: "الأَفْعَال بالمَصْرِي",
      goal: "Use bi- for the present, ha- for the future and ma-…-sh for 'not'.",
      lesson: [
        ["h", "Present: bi-"],
        ["p", "Egyptian adds بـ (bi-) to the present tense for anything happening now or regularly: باكتب (baktib, I write / I'm writing), بيشرب (biyishrab, he drinks)."],
        ["h", "Future: ha-"],
        ["p", "Swap bi- for هـ (ha-): هاكتب (haktib, I'll write), هيسافر (hayisāfir, he'll travel)."],
        ["h", "Negation: ma-…-sh"],
        ["p", "Wrap the verb: ما + verb + ش. كتبت (I wrote) → ما كتبتش (I didn't write). For the future and nouns use مش (mish): مش هروح (I won't go)."],
        ["table", ["", "Positive", "Negative"], [
          ["present", "بشرب bashrab", "ما بشربش ma-bashrabsh"],
          ["past", "شربت shribt", "ما شربتش ma-shribtish"],
          ["future", "هشرب hashrab", "مش هشرب mish hashrab"]
        ]],
        ["tip", "عايز (want) and عارف (know) are participles, not verbs — so they take مش, not ma-…-sh: مش عايز, مش عارف."]
      ],
      cards: [
        ["باكتب", "baktib", "I write / I'm writing", "أَكْتُبُ · aktubu"],
        ["بيشرب", "biyishrab", "he drinks / is drinking", "يَشْرَبُ · yashrabu"],
        ["هاروح", "ha-rūḥ", "I'll go", "سَأَذْهَبُ · sa-adhhabu"],
        ["هنسافر", "ha-nsāfir", "we'll travel", "سَنُسَافِرُ · sa-nusāfiru"],
        ["ما كتبتش", "ma-katabtish", "I didn't write", "لَمْ أَكْتُبْ · lam aktub"],
        ["ما فهمتش", "ma-fhimtish", "I didn't understand", "لَمْ أَفْهَمْ · lam afham"],
        ["مش هاروح", "mish ha-rūḥ", "I won't go", "لَنْ أَذْهَبَ · lan adhhaba"],
        ["عايز / عايزة", "ʿāyiz / ʿayza", "I want (m / f)", "أُرِيدُ · urīdu"],
        ["مش عايز", "mish ʿāyiz", "I don't want", "لَا أُرِيدُ · lā urīdu"],
        ["مش عارف", "mish ʿārif", "I don't know", "لَا أَعْرِفُ · lā aʿrifu"],
        ["شفت", "shuft", "I saw", "رَأَيْتُ · raʾaytu"],
        ["جيت", "gēt", "I came", "جِئْتُ · jiʾtu"],
        ["عملت", "ʿamalt", "I did / made", "فَعَلْتُ · faʿaltu"],
        ["بتعمل إيه؟", "bitiʿmil ēh?", "What are you doing?", "مَاذَا تَفْعَلُ؟ · mādhā tafʿalu?"]
      ]
    },
    {
      id: "e04", title: "Questions & Pronouns", ar: "الأَسْئِلَة والضَّمَائِر",
      goal: "Ask questions and use pronouns the Egyptian way.",
      lesson: [
        ["h", "Question words go last"],
        ["p", "Egyptian puts the question word at the end: إنت رايح فين؟ (you going where?) = where are you going?"],
        ["table", ["Egyptian", "Meaning", "MSA"], [
          ["إيه", "what", "مَا / مَاذَا"],
          ["مين", "who", "مَنْ"],
          ["فين", "where", "أَيْنَ"],
          ["إمتى", "when", "مَتَى"],
          ["ليه", "why", "لِمَاذَا"],
          ["إزاي", "how", "كَيْفَ"],
          ["كام", "how many / much", "كَمْ"]
        ]],
        ["h", "Pronouns"],
        ["p", "إنت / إنتي (you m/f), إحنا (we), إنتو (you pl), هم (they). The rest are close to MSA."],
        ["tip", "Make any sentence a question just by raising your voice at the end — no هل needed."]
      ],
      cards: [
        ["إيه؟", "ēh?", "what?", "مَا / مَاذَا؟"],
        ["مين؟", "mīn?", "who?", "مَنْ؟ · man?"],
        ["فين؟", "fēn?", "where?", "أَيْنَ؟ · ayna?"],
        ["منين؟", "minēn?", "from where?", "مِنْ أَيْنَ؟"],
        ["إمتى؟", "imta?", "when?", "مَتَى؟ · matā?"],
        ["ليه؟", "lēh?", "why?", "لِمَاذَا؟ · limādhā?"],
        ["إزاي؟", "izzāy?", "how?", "كَيْفَ؟ · kayfa?"],
        ["كام؟", "kām?", "how many / how much?", "كَمْ؟ · kam?"],
        ["أنهي؟", "anhi?", "which?", "أَيّ؟ · ayy?"],
        ["إحنا", "iḥna", "we", "نَحْنُ · naḥnu"],
        ["إنتو", "intu", "you (plural)", "أَنْتُمْ · antum"],
        ["إنت رايح فين؟", "inta rāyiḥ fēn?", "Where are you going?", "إِلَى أَيْنَ تَذْهَبُ؟"],
        ["ده بكام؟", "da bikām?", "How much is this?", "بِكَمْ هٰذَا؟"],
        ["اسمك إيه؟", "ismak ēh?", "What's your name?", "مَا اسْمُكَ؟"]
      ]
    },
    {
      id: "e05", title: "Around Cairo", ar: "فِي القَاهِرَة",
      goal: "Handle taxis, cafés and shops in Cairo.",
      lesson: [
        ["h", "In a taxi"],
        ["p", "Tell the driver where you're going with على (ʿala, to): على التحرير لو سمحت (to Tahrir, please). Stop him with هنا كويس (here's good)."],
        ["h", "At the ʾahwa (café)"],
        ["p", "Order with هات (hāt, bring) or عايز. Tea and coffee come سادة, مظبوط or زيادة (no sugar, medium, sweet)."],
        ["h", "Shopping"],
        ["p", "Bargain with ده كتير (that's a lot) and آخر كلام؟ (final word?). Be friendly — it's a game, not a fight."],
        ["tip", "Call a man you don't know يا باشا (ya basha) or يا أسطى (ya usṭa, for drivers and workmen). Call a woman يا مدام (ya madām)."]
      ],
      cards: [
        ["على ... لو سمحت", "ʿala ... law samaḥt", "To ..., please (taxi)", "إِلَى ... مِنْ فَضْلِكَ"],
        ["هنا كويس", "hina kwayyis", "Here is fine (stop here)"],
        ["على طول", "ʿala ṭūl", "straight ahead / right away", "مُبَاشَرَةً · mubāsharatan"],
        ["يمين / شمال", "yimīn / shimāl", "right / left", "يَمِين / يَسَار"],
        ["هات واحد شاي", "hāt wāḥid shāy", "Bring me a tea"],
        ["سادة / مظبوط / زيادة", "sāda / maẓbūṭ / ziyāda", "no sugar / medium / sweet"],
        ["الحساب كام؟", "il-ḥisāb kām?", "How much is the bill?", "كَمِ الْحِسَاب؟"],
        ["ده كتير", "da ktīr", "That's too much", "هٰذَا كَثِير · hādhā kathīr"],
        ["آخر كلام؟", "ākhir kalām?", "Final price?", "آخِر سِعْر؟"],
        ["فلوس", "filūs", "money", "نُقُود · nuqūd"],
        ["جنيه", "ginēh", "Egyptian pound", "جُنَيْه · junayh"],
        ["يا أسطى", "ya usṭa", "hey driver / boss (to a driver)"],
        ["يا باشا", "ya bāsha", "sir (friendly, to a man)"],
        ["زحمة", "zaḥma", "traffic / crowded", "زِحَام · ziḥām"],
        ["وسط البلد", "wisṭ il-balad", "downtown Cairo", "وَسَطُ الْمَدِينَة"]
      ]
    },
    {
      id: "e06", title: "Expressions & Slang", ar: "تَعْبِيرَات مَصْرِيَّة",
      goal: "Understand the colourful expressions Egyptians use.",
      lesson: [
        ["h", "Warmth in every phrase"],
        ["p", "Egyptian is famous for its humour and warmth. Many expressions are blessings or exaggerations: على راسي ('on my head') means 'with pleasure'."],
        ["h", "Responding to thanks and compliments"],
        ["p", "When someone thanks you, say العفو (il-ʿafw). When someone compliments something you have, they may say ربنا يخليه (God keep it for you)."],
        ["tip", "Use slang carefully at first — some words are friendly between friends but rude with strangers. Everything in this unit is safe to use."]
      ],
      cards: [
        ["على راسي", "ʿala rāsi", "with pleasure ('on my head')"],
        ["من عينيا", "min ʿinayya", "gladly ('from my eyes')"],
        ["حمد الله على السلامة", "ḥamdilla ʿas-salāma", "welcome back safely"],
        ["الله يسلمك", "allāh yisallimak", "God keep you safe (reply)"],
        ["تسلم إيدك", "tislam īdak", "Bless your hands (thanks for food / help)"],
        ["فاضي؟", "fāḍi?", "Are you free?"],
        ["مش فاضي", "mish fāḍi", "I'm busy (not free)"],
        ["هايل", "hāyil", "awesome / great"],
        ["جامد", "gāmid", "cool / intense (lit. 'solid')"],
        ["يا خبر!", "ya khabar!", "Oh my God! / What news!"],
        ["إن شاء الله", "in shāʾ allāh", "hopefully / maybe (very common)"],
        ["ولا يهمك", "wala yhimmak", "Don't worry about it"],
        ["خلي بالك", "khalli bālak", "Be careful / Pay attention"],
        ["أنا تحت أمرك", "ana taḥt amrak", "I'm at your service"],
        ["كله تمام", "kullu tamām", "Everything's fine"]
      ]
    }
  ]
});
