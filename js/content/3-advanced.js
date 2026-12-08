(window.CURRICULUM = window.CURRICULUM || []).push({
  id: "advanced",
  name: "Advanced",
  ar: "مُتَقَدِّم",
  code: "B2+",
  tagline: "Roots, verb forms, news and formal Arabic",
  units: [
    {
      id: "a01", title: "The Root System", ar: "الجُذُور والأَوْزَان",
      goal: "See how one 3-letter root becomes a whole family of words.",
      lesson: [
        ["h", "Root + pattern = word"],
        ["p", "Most Arabic words are a 3-consonant ROOT poured into a PATTERN. The root carries the core idea; the pattern adds the role. Root k-t-b = 'writing'."],
        ["table", ["Pattern", "Role", "k-t-b", "d-r-s"], [
          ["فَعَلَ", "basic verb", "كَتَبَ wrote", "دَرَسَ studied"],
          ["فَاعِل", "the doer", "كَاتِب writer", "دَارِس student"],
          ["مَفْعُول", "done-to", "مَكْتُوب written", "مَدْرُوس studied"],
          ["مَفْعَل(ة)", "place", "مَكْتَب / مَكْتَبَة", "مَدْرَسَة"],
          ["فِعَالَة", "the activity", "كِتَابَة writing", "دِرَاسَة study"]
        ]],
        ["p", "The patterns are written with the 'dummy' root ف-ع-ل (f-ʿ-l, 'doing'). فَاعِل = 'one who does'."],
        ["tip", "When you meet a new word, strip the extra letters to find the root, then guess. مَلْعَب has root l-ʿ-b (play) + ma- (place) → playground / stadium. Correct!"]
      ],
      cards: [
        ["ك - ت - ب", "k-t-b", "root: writing"],
        ["كَاتِب", "kātib", "writer (fāʿil = doer)"],
        ["مَكْتُوب", "maktūb", "written / a letter (mafʿūl)", "", "also 'fate' — what is written"],
        ["مَكْتَب", "maktab", "office / desk (place)"],
        ["مَكْتَبَة", "maktaba", "library / bookshop"],
        ["كِتَابَة", "kitāba", "(the act of) writing"],
        ["د - ر - س", "d-r-s", "root: studying"],
        ["دِرَاسَة", "dirāsa", "study (noun)"],
        ["ع - ل - م", "ʿ-l-m", "root: knowing"],
        ["عِلْم", "ʿilm", "knowledge / science"],
        ["عَالِم", "ʿālim", "scholar / scientist"],
        ["مَعْلُومَات", "maʿlūmāt", "information (things known)"],
        ["ل - ع - ب", "l-ʿ-b", "root: playing"],
        ["مَلْعَب", "malʿab", "stadium / playground (place of playing)"],
        ["لَاعِب", "lāʿib", "player"],
        ["ط - ب - خ", "ṭ-b-kh", "root: cooking"],
        ["مَطْبُوخ", "maṭbūkh", "cooked"]
      ]
    },
    {
      id: "a02", title: "Verb Forms I–X", ar: "أَوْزَان الأَفْعَال",
      goal: "Recognise the ten verb patterns and what each one does.",
      lesson: [
        ["h", "One root, up to ten verbs"],
        ["p", "Every root can be stretched into derived verb 'forms', each shifting the meaning in a typical way. Grammars refer to them by Roman numerals."],
        ["table", ["Form", "Pattern", "Typical meaning", "Example"], [
          ["I", "فَعَلَ", "basic", "عَلِمَ knew"],
          ["II", "فَعَّلَ", "make someone do", "عَلَّمَ taught"],
          ["III", "فَاعَلَ", "do with / to someone", "سَاعَدَ helped"],
          ["IV", "أَفْعَلَ", "causative", "أَرْسَلَ sent"],
          ["V", "تَفَعَّلَ", "do to oneself (of II)", "تَعَلَّمَ learned"],
          ["VI", "تَفَاعَلَ", "do to each other", "تَعَاوَنَ cooperated"],
          ["VII", "اِنْفَعَلَ", "passive-like", "اِنْكَسَرَ broke"],
          ["VIII", "اِفْتَعَلَ", "reflexive / varied", "اِجْتَمَعَ met"],
          ["IX", "اِفْعَلَّ", "colours / defects", "اِحْمَرَّ blushed"],
          ["X", "اِسْتَفْعَلَ", "seek / consider", "اِسْتَخْدَمَ used"]
        ]],
        ["tip", "Learn Forms II, V, VIII and X first — they're the most common after Form I. Form IX is rare."]
      ],
      cards: [
        ["I · عَلِمَ", "ʿalima", "he knew — basic meaning"],
        ["II · عَلَّمَ", "ʿallama", "he taught — make someone know"],
        ["III · سَاعَدَ", "sāʿada", "he helped — action toward someone"],
        ["IV · أَرْسَلَ", "arsala", "he sent — causative"],
        ["V · تَعَلَّمَ", "taʿallama", "he learned — reflexive of II"],
        ["VI · تَعَاوَنَ", "taʿāwana", "he cooperated — mutual action"],
        ["VII · اِنْكَسَرَ", "inkasara", "it broke — passive-like"],
        ["VIII · اِجْتَمَعَ", "ijtamaʿa", "he met / gathered"],
        ["IX · اِحْمَرَّ", "iḥmarra", "he blushed / turned red"],
        ["X · اِسْتَخْدَمَ", "istakhdama", "he used — seek / make use of"],
        ["كَسَرَ / اِنْكَسَرَ", "kasara / inkasara", "he broke (it) / it broke (I vs VII)"],
        ["جَمَعَ / اِجْتَمَعَ", "jamaʿa / ijtamaʿa", "he gathered (it) / he met (I vs VIII)"],
        ["قَبِلَ / اِسْتَقْبَلَ", "qabila / istaqbala", "he accepted / he received a guest (I vs X)"],
        ["فَهِمَ / تَفَاهَمَ", "fahima / tafāhama", "he understood / they understood each other (I vs VI)"]
      ]
    },
    {
      id: "a03", title: "Participles & Verbal Nouns", ar: "المَصْدَر واسْم الفَاعِل",
      goal: "Turn any verb into 'the doing', 'the doer' and 'the done'.",
      lesson: [
        ["h", "Verbal nouns (maṣdar)"],
        ["p", "The maṣdar is the noun for the action, like '-ing' or '-tion'. For derived forms it's predictable: Form II تَفْعِيل (تَعْلِيم, education), Form X اِسْتِفْعَال (اِسْتِخْدَام, use)."],
        ["h", "Participles"],
        ["p", "Active participle = the one doing; passive = the one it's done to. For derived forms, both start with mu-: the active has i (مُعَلِّم teacher), the passive has a (مُعَلَّم taught)."],
        ["table", ["Form", "Maṣdar", "Active", "Passive"], [
          ["II", "تَعْلِيم", "مُعَلِّم", "مُعَلَّم"],
          ["IV", "إِرْسَال", "مُرْسِل", "مُرْسَل"],
          ["VIII", "اِجْتِمَاع", "مُجْتَمِع", "مُجْتَمَع"],
          ["X", "اِسْتِخْدَام", "مُسْتَخْدِم", "مُسْتَخْدَم"]
        ]],
        ["tip", "Active participles often act like a present tense in speech: أَنَا ذَاهِب = I'm going. Egyptian: أنا رايح (ana rāyiḥ)."]
      ],
      cards: [
        ["تَعْلِيم", "taʿlīm", "education (maṣdar, Form II)"],
        ["تَعَلُّم", "taʿallum", "learning (maṣdar, Form V)"],
        ["اِسْتِخْدَام", "istikhdām", "use / usage (Form X)"],
        ["اِجْتِمَاع", "ijtimāʿ", "meeting (Form VIII)"],
        ["إِرْسَال", "irsāl", "sending / broadcast (Form IV)"],
        ["مُسَاعَدَة", "musāʿada", "help (Form III)"],
        ["مُسْتَخْدِم", "mustakhdim", "user (active, X)"],
        ["مُسْتَخْدَم", "mustakhdam", "used (passive, X)"],
        ["مُجْتَمَع", "mujtamaʿ", "society (passive VIII: 'gathered')"],
        ["مُرْسِل", "mursil", "sender"],
        ["ذَاهِب", "dhāhib", "going (active participle)", "رايح · rāyiḥ"],
        ["عَارِف", "ʿārif", "knowing / I know", "عارف · ʿārif"],
        ["مَفْهُوم", "mafhūm", "understood / concept", "مفهوم · mafhūm — 'got it'"],
        ["مَشْهُور", "mashhūr", "famous (passive, I)"]
      ]
    },
    {
      id: "a04", title: "Relative Clauses", ar: "الاِسْم المَوْصُول",
      goal: "Say 'the man who…', 'the book that…'.",
      lesson: [
        ["h", "Who / which / that"],
        ["p", "Relative pronouns agree with the noun: الَّذِي (m), الَّتِي (f), الَّذِينَ (people, plural). Egyptian uses one word for all: اللي (illi)."],
        ["ex", "الرَّجُلُ الَّذِي يَعْمَلُ هُنَا", "ar-rajulu lladhī yaʿmalu hunā", "the man who works here"],
        ["ex", "السَّيَّارَةُ الَّتِي اشْتَرَيْتُهَا", "as-sayyāratu llatī shtaraytuhā", "the car that I bought (it)"],
        ["h", "The 'returning' pronoun"],
        ["p", "When the noun is the object, Arabic repeats it as a pronoun ending: 'the car that I bought IT' → اشْتَرَيْتُهَا. This is required."],
        ["h", "No relative after indefinite nouns"],
        ["p", "If the noun has no al-, leave out الَّذِي completely: رَجُلٌ يَعْمَلُ هُنَا = a man who works here."],
        ["tip", "مَا (what) and مَنْ (whoever) work as relatives too: أَفْهَمُ مَا تَقُولُ = I understand what you say."]
      ],
      cards: [
        ["الَّذِي", "alladhī", "who / which (m)", "اللي · illi"],
        ["الَّتِي", "allatī", "who / which (f)", "اللي · illi"],
        ["الَّذِينَ", "alladhīna", "who (plural people)", "اللي · illi"],
        ["الرَّجُلُ الَّذِي يَعْمَلُ هُنَا", "ar-rajulu lladhī yaʿmalu hunā", "the man who works here", "الراجل اللي بيشتغل هنا · ir-rāgil illi biyishtaghal hina"],
        ["الْبِنْتُ الَّتِي تَدْرُسُ مَعِي", "al-bintu llatī tadrusu maʿī", "the girl who studies with me"],
        ["السَّيَّارَةُ الَّتِي اشْتَرَيْتُهَا", "as-sayyāratu llatī shtaraytuhā", "the car that I bought"],
        ["الْكِتَابُ الَّذِي قَرَأْتُهُ", "al-kitābu lladhī qaraʾtuhu", "the book that I read"],
        ["رَجُلٌ يَعْمَلُ هُنَا", "rajulun yaʿmalu hunā", "a man who works here (no alladhī)"],
        ["مَا تَقُولُ", "mā taqūlu", "what you say", "اللي بتقوله · illi bitʾūlu"],
        ["مَنْ يَدْرُسُ يَنْجَحُ", "man yadrusu yanjaḥu", "whoever studies succeeds"],
        ["كُلُّ مَا", "kullu mā", "everything that"],
        ["حَيْثُ", "ḥaythu", "where (relative)", "مطرح ما · maṭraḥ ma"]
      ]
    },
    {
      id: "a05", title: "Connectors", ar: "أَدَوَات الرَّبْط",
      goal: "Link ideas like a fluent speaker or writer.",
      lesson: [
        ["h", "Why connectors matter"],
        ["p", "Beginners chain sentences with وَ (and). Fluent Arabic uses a rich set of connectors to show cause, contrast and sequence. Swapping a few وَ for these instantly raises your level."],
        ["h", "Watch what follows"],
        ["p", "لِأَنَّ, لٰكِنَّ and رَغْمَ أَنَّ need a noun or a pronoun suffix after them: لِأَنَّهُ مَشْغُول (because he is busy), لٰكِنَّنِي (but I)."],
        ["table", ["Purpose", "Connectors"], [
          ["cause", "لِأَنَّ · بِسَبَبِ · إِذْ"],
          ["result", "لِذٰلِكَ · بِالتَّالِي · فَـ"],
          ["contrast", "لٰكِنَّ · بَيْنَمَا · عَلَى الرَّغْمِ مِنْ"],
          ["addition", "كَمَا · بِالْإِضَافَةِ إِلَى · أَيْضًا"]
        ]],
        ["tip", "فَـ (fa-) is the most Arabic of all connectors: 'and so / and then'. It's written attached to the next word."]
      ],
      cards: [
        ["لٰكِنَّ", "lākinna", "but / however", "بس · bass"],
        ["لِأَنَّ", "li-anna", "because", "عشان · ʿashān"],
        ["بِسَبَبِ", "bi-sababi", "because of"],
        ["لِذٰلِكَ", "li-dhālika", "therefore"],
        ["فَـ", "fa-", "so / and then"],
        ["بِالتَّالِي", "bit-tālī", "consequently"],
        ["كَمَا", "kamā", "also / as"],
        ["أَيْضًا", "ayḍan", "also / too", "كمان · kamān"],
        ["بِالْإِضَافَةِ إِلَى", "bil-iḍāfati ilā", "in addition to"],
        ["عَلَى الرَّغْمِ مِنْ", "ʿalā r-raghmi min", "despite"],
        ["رَغْمَ أَنَّ", "raghma anna", "although"],
        ["بَيْنَمَا", "baynamā", "while / whereas"],
        ["مِنْ نَاحِيَةٍ أُخْرَى", "min nāḥiyatin ukhrā", "on the other hand"],
        ["إِذَا", "idhā", "if", "لو · law"],
        ["حَتَّى", "ḥattā", "until / even / so that"],
        ["أَيْ", "ay", "that is / i.e."],
        ["فِي الْوَاقِعِ", "fī l-wāqiʿi", "in fact"],
        ["أَخِيرًا", "akhīran", "finally"]
      ]
    },
    {
      id: "a06", title: "News & Media", ar: "الإِعْلَام",
      goal: "Follow headlines on Al Jazeera or BBC Arabic.",
      lesson: [
        ["h", "The language of the news"],
        ["p", "News is the purest MSA you'll hear. Sentences usually start with the verb, use the passive a lot, and love Form IV and VIII verbs."],
        ["h", "Reporting verbs"],
        ["p", "قَالَ (said) is too plain for the news. Reporters use أَعْلَنَ (announced), صَرَّحَ (declared), أَكَّدَ (confirmed), أَشَارَ إِلَى (pointed out)."],
        ["ex", "أَعْلَنَتِ الْحُكُومَةُ ...", "aʿlanati l-ḥukūmatu ...", "the government announced ..."],
        ["tip", "Practice: read one headline a day on aljazeera.net. Pick out the verb first — it's almost always the first word."]
      ],
      cards: [
        ["أَخْبَار", "akhbār", "news"],
        ["خَبَر عَاجِل", "khabar ʿājil", "breaking news"],
        ["صَحِيفَة", "ṣaḥīfa", "newspaper", "جورنال · gurnāl"],
        ["مَقَال", "maqāl", "article"],
        ["مُرَاسِل", "murāsil", "correspondent"],
        ["تَقْرِير", "taqrīr", "report"],
        ["مُؤْتَمَر صَحَفِيّ", "muʾtamar ṣaḥafiyy", "press conference"],
        ["وَسَائِل الْإِعْلَام", "wasāʾil al-iʿlām", "the media"],
        ["بَيَان", "bayān", "statement"],
        ["مَصْدَر", "maṣdar", "source"],
        ["أَعْلَنَ", "aʿlana", "announced"],
        ["صَرَّحَ", "ṣarraḥa", "declared / stated"],
        ["أَكَّدَ", "akkada", "confirmed / stressed"],
        ["أَشَارَ إِلَى", "ashāra ilā", "pointed out"],
        ["وَفْقًا لِـ", "wafqan li-", "according to"],
        ["حَادِث", "ḥādith", "accident / incident", "حادثة · ḥadsa"],
        ["مُقَابَلَة", "muqābala", "interview"]
      ]
    },
    {
      id: "a07", title: "Politics & Society", ar: "السِّيَاسَة والمُجْتَمَع",
      goal: "Discuss government, rights and society.",
      lesson: [
        ["h", "Abstract nouns in -iyya"],
        ["p", "Many abstract ideas end in ـِيَّة (-iyya): حُرِّيَّة (freedom), دِيمُقْرَاطِيَّة (democracy), مَسْؤُولِيَّة (responsibility)."],
        ["h", "Nisba adjectives everywhere"],
        ["p", "The -iyy ending turns any noun into an adjective: سِيَاسَة → سِيَاسِيّ (political / politician), اِقْتِصَاد → اِقْتِصَادِيّ (economic)."],
        ["ex", "الْوَضْعُ السِّيَاسِيّ", "al-waḍʿu s-siyāsiyy", "the political situation"]
      ],
      cards: [
        ["حُكُومَة", "ḥukūma", "government"],
        ["دَوْلَة", "dawla", "state / country"],
        ["رَئِيس", "raʾīs", "president / head"],
        ["وَزِير", "wazīr", "minister"],
        ["اِنْتِخَابَات", "intikhābāt", "elections"],
        ["بَرْلَمَان", "barlamān", "parliament"],
        ["مُجْتَمَع", "mujtamaʿ", "society"],
        ["سِيَاسَة", "siyāsa", "politics / policy"],
        ["سِيَاسِيّ", "siyāsiyy", "political / politician"],
        ["حُرِّيَّة", "ḥurriyya", "freedom"],
        ["حُقُوق الْإِنْسَان", "ḥuqūq al-insān", "human rights"],
        ["قَانُون", "qānūn", "law"],
        ["مُوَاطِن", "muwāṭin", "citizen"],
        ["مُفَاوَضَات", "mufāwaḍāt", "negotiations"],
        ["اِتِّفَاقِيَّة", "ittifāqiyya", "agreement / treaty"],
        ["مَسْؤُولِيَّة", "masʾūliyya", "responsibility"],
        ["الْوَضْعُ السِّيَاسِيّ", "al-waḍʿu s-siyāsiyy", "the political situation"]
      ]
    },
    {
      id: "a08", title: "Economy & Business", ar: "الاِقْتِصَاد والأَعْمَال",
      goal: "Talk about money, markets and business.",
      lesson: [
        ["h", "Business vocabulary"],
        ["p", "Business Arabic is heavy on Form VIII (اِسْتِثْمَار is X, اِقْتِصَاد is VIII) and nisba adjectives (مَالِيّ financial, تِجَارِيّ commercial)."],
        ["h", "Numbers in context"],
        ["p", "Percentages use فِي الْمِئَة (in the hundred): عَشَرَة فِي الْمِئَة = 10%."],
        ["ex", "اِرْتَفَعَتِ الْأَسْعَارُ بِنِسْبَةِ عَشَرَة فِي الْمِئَة", "irtafaʿati l-asʿāru bi-nisbati ʿashara fī l-miʾa", "prices rose by 10%"]
      ],
      cards: [
        ["اِقْتِصَاد", "iqtiṣād", "economy"],
        ["اِقْتِصَادِيّ", "iqtiṣādiyy", "economic"],
        ["تِجَارَة", "tijāra", "trade / commerce"],
        ["سُوق / أَسْوَاق", "sūq / aswāq", "market / markets"],
        ["شَرِكَة نَاشِئَة", "sharika nāshiʾa", "start-up"],
        ["اِسْتِثْمَار", "istithmār", "investment"],
        ["رِبْح / أَرْبَاح", "ribḥ / arbāḥ", "profit / profits"],
        ["خَسَارَة", "khasāra", "loss"],
        ["مِيزَانِيَّة", "mīzāniyya", "budget"],
        ["ضَرِيبَة", "ḍarība", "tax"],
        ["أَسْعَار", "asʿār", "prices"],
        ["اِرْتَفَعَ", "irtafaʿa", "rose / went up"],
        ["اِنْخَفَضَ", "inkhafaḍa", "fell / went down"],
        ["عَمِيل", "ʿamīl", "client / customer"],
        ["عَقْد", "ʿaqd", "contract"],
        ["فِي الْمِئَة", "fī l-miʾa", "percent", "في المية · fil-miyya"]
      ]
    },
    {
      id: "a09", title: "Science & Technology", ar: "العُلُوم والتِّقْنِيَّة",
      goal: "Talk about computers, research and the modern world.",
      lesson: [
        ["h", "Native coinages vs borrowings"],
        ["p", "MSA builds native tech words from roots: حَاسُوب (computer, from ḥ-s-b 'to calculate'). Everyday speech borrows English: كمبيوتر, موبايل. Learn both."],
        ["h", "-iyy adjectives for fields"],
        ["p", "ذَكَاء اصْطِنَاعِيّ (artificial intelligence) = 'intelligence made-ial'. Most fields of science follow the nisba pattern: كِيمْيَائِيّ (chemical), رَقْمِيّ (digital)."],
        ["tip", "Arabic-speaking developers mostly use English terms at work, but formal reports and news use the MSA words."]
      ],
      cards: [
        ["حَاسُوب", "ḥāsūb", "computer", "كمبيوتر · kombyūtar"],
        ["هَاتِف ذَكِيّ", "hātif dhakiyy", "smartphone", "موبايل · mobāyl"],
        ["إِنْتَرْنِت", "intarnit", "internet"],
        ["بَرْنَامَج", "barnāmaj", "program / software", "برنامج · barnāmig"],
        ["تَطْبِيق", "taṭbīq", "app / application"],
        ["ذَكَاء اصْطِنَاعِيّ", "dhakāʾ iṣṭināʿiyy", "artificial intelligence"],
        ["بَيَانَات", "bayānāt", "data"],
        ["رَقْمِيّ", "raqmiyy", "digital"],
        ["شَبَكَة", "shabaka", "network"],
        ["بَحْث عِلْمِيّ", "baḥth ʿilmiyy", "scientific research"],
        ["تَجْرِبَة", "tajriba", "experiment / experience"],
        ["نَظَرِيَّة", "naẓariyya", "theory"],
        ["اِكْتِشَاف", "iktishāf", "discovery"],
        ["اِخْتِرَاع", "ikhtirāʿ", "invention"],
        ["طَاقَة", "ṭāqa", "energy"],
        ["تِقْنِيَّة", "tiqniyya", "technology"]
      ]
    },
    {
      id: "a10", title: "Environment & Nature", ar: "البِيئَة والطَّبِيعَة",
      goal: "Discuss nature, climate and the environment.",
      lesson: [
        ["h", "Nature words"],
        ["p", "Many nature words are ancient and very stable across the Arab world: بَحْر (sea), جَبَل (mountain), صَحْرَاء (desert), نَهْر (river)."],
        ["h", "Modern environmental vocabulary"],
        ["p", "Climate topics use compounds and iḍāfa: تَغَيُّرُ الْمُنَاخ (climate change = 'change of the climate'), الطَّاقَةُ الْمُتَجَدِّدَة (renewable energy)."],
        ["ex", "تَغَيُّرُ الْمُنَاخِ يُهَدِّدُ الْعَالَم", "taghayyuru l-munākhi yuhaddidu l-ʿālam", "climate change threatens the world"]
      ],
      cards: [
        ["بِيئَة", "bīʾa", "environment"],
        ["طَبِيعَة", "ṭabīʿa", "nature"],
        ["بَحْر", "baḥr", "sea"],
        ["نَهْر", "nahr", "river"],
        ["جَبَل", "jabal", "mountain", "جبل · gabal"],
        ["صَحْرَاء", "ṣaḥrāʾ", "desert"],
        ["غَابَة", "ghāba", "forest"],
        ["شَجَرَة", "shajara", "tree", "شجرة · shagara"],
        ["حَيَوَان", "ḥayawān", "animal"],
        ["مُنَاخ", "munākh", "climate"],
        ["تَغَيُّرُ الْمُنَاخ", "taghayyuru l-munākh", "climate change"],
        ["تَلَوُّث", "talawwuth", "pollution"],
        ["الطَّاقَةُ الْمُتَجَدِّدَة", "aṭ-ṭāqatu l-mutajaddida", "renewable energy"],
        ["إِعَادَةُ التَّدْوِير", "iʿādatu t-tadwīr", "recycling"],
        ["جَفَاف", "jafāf", "drought"],
        ["فَيَضَان", "fayaḍān", "flood"]
      ]
    },
    {
      id: "a11", title: "Emotions & Ideas", ar: "المَشَاعِر والأَفْكَار",
      goal: "Express deeper feelings and abstract ideas.",
      lesson: [
        ["h", "Feelings as nouns"],
        ["p", "Arabic often expresses emotion with a noun: أَشْعُرُ بِالْفَخْر (I feel pride) rather than 'I'm proud'. Use أَشْعُرُ بِـ + noun."],
        ["h", "Words with no clean English equivalent"],
        ["p", "حَنِين is a tender, aching longing for home or the past. طَرَب is the ecstatic emotion music creates. These words show how Arabic slices up feeling."],
        ["ex", "أَشْعُرُ بِالْحَنِينِ إِلَى بَلَدِي", "ashʿuru bil-ḥanīni ilā baladī", "I feel a longing for my country"]
      ],
      cards: [
        ["سَعَادَة", "saʿāda", "happiness"],
        ["حُزْن", "ḥuzn", "sadness"],
        ["خَوْف", "khawf", "fear"],
        ["غَضَب", "ghaḍab", "anger"],
        ["أَمَل", "amal", "hope"],
        ["ثِقَة", "thiqa", "trust / confidence"],
        ["صَبْر", "ṣabr", "patience"],
        ["حَنِين", "ḥanīn", "longing / nostalgia"],
        ["فَخْر", "fakhr", "pride"],
        ["طَرَب", "ṭarab", "musical ecstasy"],
        ["قَلَق", "qalaq", "anxiety / worry", "قلق · ʾalaʾ"],
        ["مُتَحَمِّس", "mutaḥammis", "excited / enthusiastic"],
        ["خَيْبَة أَمَل", "khaybat amal", "disappointment"],
        ["شَجَاعَة", "shajāʿa", "courage"],
        ["أَشْعُرُ بِـ ...", "ashʿuru bi- ...", "I feel ...", "حاسس بـ · ḥāsis bi"],
        ["فِكْرَة / أَفْكَار", "fikra / afkār", "idea / ideas"]
      ]
    },
    {
      id: "a12", title: "Idioms & Proverbs", ar: "الأَمْثَال والتَّعَابِير",
      goal: "Sound natural with everyday sayings and proverbs.",
      lesson: [
        ["h", "Everyday expressions"],
        ["p", "Phrases with اللّٰه (God) are used by Arabic speakers of every background as ordinary expressions — like 'goodbye' was once 'God be with ye'."],
        ["h", "Proverbs (أَمْثَال)"],
        ["p", "Proverbs are quoted constantly in conversation and writing. Using even one or two correctly makes a big impression."],
        ["tip", "إِنْ شَاءَ اللّٰه is said about ANY future plan, even trivial ones: 'see you tomorrow, in shāʾ allāh'."]
      ],
      cards: [
        ["إِنْ شَاءَ اللّٰه", "in shāʾa llāh", "God willing (any future plan)"],
        ["مَا شَاءَ اللّٰه", "mā shāʾa llāh", "Wow / bless it (admiration)"],
        ["الْحَمْدُ لِلّٰه", "al-ḥamdu lillāh", "Thank God / praise be"],
        ["يَا سَلَام", "yā salām", "Wow! / How wonderful!"],
        ["حَمْدًا لِلّٰهِ عَلَى السَّلَامَة", "ḥamdan lillāhi ʿalā s-salāma", "Welcome back safely", "حمد الله على السلامة · ḥamdilla ʿas-salāma"],
        ["الصَّبْرُ مِفْتَاحُ الْفَرَجِ", "aṣ-ṣabru miftāḥu l-faraji", "Patience is the key to relief"],
        ["الْوَقْتُ كَالسَّيْفِ", "al-waqtu ka-s-sayfi", "Time is like a sword (use it or it cuts you)"],
        ["مَنْ جَدَّ وَجَدَ", "man jadda wajada", "Whoever strives, finds"],
        ["خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ", "khayru l-kalāmi mā qalla wa-dalla", "The best speech is brief and to the point"],
        ["الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ", "al-ʿaqlu s-salīmu fī l-jismi s-salīm", "A sound mind in a sound body"],
        ["اُطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ", "uṭlubū l-ʿilma mina l-mahdi ilā l-laḥd", "Seek knowledge from cradle to grave"],
        ["الْجَارُ قَبْلَ الدَّار", "al-jāru qabla d-dār", "Choose the neighbour before the house"],
        ["لِكُلِّ جَوَادٍ كَبْوَة", "li-kulli jawādin kabwa", "Every horse stumbles (everyone makes mistakes)"],
        ["الْقِرْدُ فِي عَيْنِ أُمِّهِ غَزَال", "al-qirdu fī ʿayni ummihi ghazāl", "To his mother, a monkey is a gazelle"]
      ]
    },
    {
      id: "a13", title: "Formal Writing", ar: "الكِتَابَة الرَّسْمِيَّة",
      goal: "Write emails, letters and essays in a formal register.",
      lesson: [
        ["h", "Formal letters are formulaic"],
        ["p", "Formal Arabic letters open and close with fixed formulas. Learn them as whole chunks and your writing will immediately sound professional."],
        ["h", "Structure of a formal email"],
        ["table", ["Part", "Typical phrase"], [
          ["Greeting", "السَّيِّد ... الْمُحْتَرَم"],
          ["Opening", "تَحِيَّةً طَيِّبَةً وَبَعْدُ"],
          ["Purpose", "أَكْتُبُ إِلَيْكُمْ بِخُصُوصِ ..."],
          ["Request", "أَرْجُو التَّكَرُّمَ بِـ ..."],
          ["Closing", "وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ"]
        ]],
        ["tip", "Essay phrases like مِنَ الْجَدِيرِ بِالذِّكْرِ (it's worth mentioning) lift the register of any text instantly."]
      ],
      cards: [
        ["تَحِيَّةً طَيِّبَةً وَبَعْدُ", "taḥiyyatan ṭayyibatan wa-baʿdu", "Kind greetings, and then… (opening)"],
        ["السَّيِّد / السَّيِّدَة", "as-sayyid / as-sayyida", "Mr. / Mrs."],
        ["الْمُحْتَرَم", "al-muḥtaram", "respected (after a name, like 'Dear')"],
        ["أَكْتُبُ إِلَيْكُمْ بِخُصُوصِ ...", "aktubu ilaykum bi-khuṣūṣi ...", "I'm writing to you regarding ..."],
        ["يُسْعِدُنِي أَنْ ...", "yusʿidunī an ...", "I am pleased to ..."],
        ["أَوَدُّ أَنْ ...", "awaddu an ...", "I would like to ..."],
        ["أَرْجُو التَّكَرُّمَ بِـ ...", "arjū t-takarruma bi- ...", "I kindly request that you ..."],
        ["فِيمَا يَتَعَلَّقُ بِـ", "fīmā yataʿallaqu bi-", "regarding / with respect to"],
        ["مِنَ الْجَدِيرِ بِالذِّكْرِ أَنَّ", "mina l-jadīri bidh-dhikri anna", "It is worth mentioning that"],
        ["مِمَّا لَا شَكَّ فِيهِ أَنَّ", "mimmā lā shakka fīhi anna", "There is no doubt that"],
        ["وَفِي هٰذَا السِّيَاقِ", "wa-fī hādhā s-siyāqi", "In this context"],
        ["يُشَارُ إِلَى أَنَّ", "yushāru ilā anna", "It should be noted that"],
        ["فِي الْخِتَامِ", "fī l-khitāmi", "In conclusion"],
        ["مُرْفَق", "murfaq", "attached (file)"],
        ["وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ", "wa-tafaḍḍalū bi-qabūli fāʾiqi l-iḥtirām", "Yours faithfully (closing)"]
      ]
    },
    {
      id: "a14", title: "Culture & Arts", ar: "الثَّقَافَة والفُنُون",
      goal: "Talk about literature, music, film and heritage.",
      lesson: [
        ["h", "A culture of words"],
        ["p", "Poetry (شِعْر) has been the highest art in Arabic culture for over 1,500 years. Even today, poetry competitions draw TV audiences of millions."],
        ["h", "Great names to know"],
        ["p", "Umm Kulthum (أُمّ كُلْثُوم) — the voice of Egypt. Naguib Mahfouz (نَجِيب مَحْفُوظ) — Nobel-winning novelist of Cairo. Al-Mutanabbi (الْمُتَنَبِّي) — the most quoted classical poet."],
        ["tip", "Listening to Umm Kulthum or Fairuz with lyrics is a beautiful way to train your ear for long, clear Arabic vowels."]
      ],
      cards: [
        ["ثَقَافَة", "thaqāfa", "culture"],
        ["فَنّ / فُنُون", "fann / funūn", "art / arts"],
        ["أَدَب", "adab", "literature / good manners"],
        ["شِعْر", "shiʿr", "poetry"],
        ["شَاعِر", "shāʿir", "poet"],
        ["رِوَايَة", "riwāya", "novel"],
        ["قِصَّة", "qiṣṣa", "story", "حكاية · ḥikāya"],
        ["مُوسِيقَى", "mūsīqā", "music", "مزيكا · mazzīka"],
        ["أُغْنِيَة", "ughniya", "song", "أغنية · ughniyya"],
        ["فِيلْم / أَفْلَام", "fīlm / aflām", "film / films"],
        ["مَسْرَح", "masraḥ", "theatre"],
        ["رَسْم", "rasm", "drawing / painting"],
        ["خَطّ عَرَبِيّ", "khaṭṭ ʿarabiyy", "Arabic calligraphy"],
        ["تُرَاث", "turāth", "heritage"],
        ["حَضَارَة", "ḥaḍāra", "civilisation"],
        ["مَعْرِض", "maʿriḍ", "exhibition"]
      ]
    }
  ]
});
