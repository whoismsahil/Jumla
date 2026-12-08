/*
 * HARF · حَرْف — COURSE CONTENT
 * ---------------------------------------------------------------------------
 * Each level file pushes one level into window.CURRICULUM.
 *
 * Unit lesson blocks (rendered as the "lesson" before the cards):
 *   ["h", heading]                       section heading
 *   ["p", text]                          paragraph (Arabic inside is auto-styled)
 *   ["ex", arabic, translit, english]    example row
 *   ["tip", text]                        highlighted teacher tip
 *   ["table", [headers], [[cells]...]]   small table
 *
 * Card tuple: [arabic, transliteration, english, egyptian?, note?]
 */
(window.CURRICULUM = window.CURRICULUM || []).push({
  id: "foundations",
  name: "Foundations",
  ar: "الأَسَاس",
  code: "Script",
  tagline: "Read and sound out Arabic script",
  units: [
    {
      id: "f01", title: "The Dot Family", ar: "عَائِلَة النُّقَط",
      goal: "Understand how Arabic script works and read your first six letters.",
      lesson: [
        ["h", "How Arabic script works"],
        ["p", "Arabic is written right → left in joined-up letters. There are 28 letters and no capitals. Most letters have up to four shapes — on their own, at the start, in the middle and at the end of a word — but the core shape stays recognisable."],
        ["p", "Everyday Arabic writes only consonants and long vowels. Short vowels are small marks above or below letters, and appear in children's books, the Qur'an and learner materials like this app."],
        ["h", "The dot family"],
        ["p", "Five letters share the same boat-shaped body. Only the dots tell them apart — so always look at the dots first."],
        ["table", ["Letter", "Start", "Middle", "End", "Sound"], [
          ["ب", "بـ", "ـبـ", "ـب", "b · 1 dot below"],
          ["ت", "تـ", "ـتـ", "ـت", "t · 2 dots above"],
          ["ث", "ثـ", "ـثـ", "ـث", "th (think) · 3 above"],
          ["ن", "نـ", "ـنـ", "ـن", "n · 1 above"],
          ["ي", "يـ", "ـيـ", "ـي", "y / ī · 2 below"]
        ]],
        ["p", "ا (alif) is a single vertical stroke. It carries the long ā sound, and it never joins to the letter after it."],
        ["tip", "If you see a gap in the middle of a word, a non-joining letter like ا is the reason. It is still one word."],
        ["h", "Your first words"],
        ["ex", "بَاب", "bāb", "door"],
        ["ex", "بَيْت", "bayt", "house"],
        ["ex", "بِنْت", "bint", "girl"]
      ],
      cards: [
        ["ا", "alif", "ā (long a) — never joins left", "", "ا ـا"],
        ["ب", "bāʾ", "b — as in 'bat' · 1 dot below", "", "بـ ـبـ ـب"],
        ["ت", "tāʾ", "t — as in 'tea' · 2 dots above", "", "تـ ـتـ ـت"],
        ["ث", "thāʾ", "th — as in 'think' · 3 dots above", "pronounced t or s", "ثـ ـثـ ـث"],
        ["ن", "nūn", "n — as in 'noon' · 1 dot above", "", "نـ ـنـ ـن"],
        ["ي", "yāʾ", "y — or long ī · 2 dots below", "", "يـ ـيـ ـي"],
        ["بَاب", "bāb", "door"],
        ["بَيْت", "bayt", "house", "بيت · bēt"],
        ["بِنْت", "bint", "girl"],
        ["تِين", "tīn", "figs"],
        ["بَنَات", "banāt", "girls"],
        ["ثَابِت", "thābit", "fixed / steady", "ثابت · sābit"],
        ["اِبْن", "ibn", "son"]
      ]
    },
    {
      id: "f02", title: "The Hook Family", ar: "عَائِلَة الجِيم",
      goal: "Read ج ح خ and the two 'd' letters د ذ.",
      lesson: [
        ["h", "Three letters, one hook"],
        ["p", "ج ح خ share a hook-shaped body. Again, the dots decide: one dot inside (ج), no dot (ح), one dot on top (خ)."],
        ["table", ["Letter", "Start", "Middle", "End", "Sound"], [
          ["ج", "جـ", "ـجـ", "ـج", "j (jam)"],
          ["ح", "حـ", "ـحـ", "ـح", "ḥ — breathy h"],
          ["خ", "خـ", "ـخـ", "ـخ", "kh (loch)"]
        ]],
        ["h", "Two sounds English doesn't have"],
        ["p", "ح (ḥāʾ) is a strong, whispered h from the middle of the throat — like breathing on glasses to clean them. It is NOT the same as the soft English h."],
        ["p", "خ (khāʾ) is a rough sound from the back of the mouth, like Scottish 'loch' or German 'Bach'."],
        ["h", "د and ذ"],
        ["p", "د (dāl) is a plain d. ذ (dhāl) adds a dot and sounds like 'th' in 'this'. Like ا, both are non-joiners: they connect to the letter before them, never to the one after."],
        ["tip", "Egyptians pronounce ج as a hard g: جديد is 'gidīd'. Both are correct — MSA uses j."],
        ["ex", "جَدِيد", "jadīd", "new"],
        ["ex", "حَبِيبِي", "ḥabībī", "my darling"]
      ],
      cards: [
        ["ج", "jīm", "j — as in 'jam' · dot inside", "pronounced g (gīm)", "جـ ـجـ ـج"],
        ["ح", "ḥāʾ", "ḥ — breathy throat h · no dot", "", "حـ ـحـ ـح"],
        ["خ", "khāʾ", "kh — Scottish 'loch' · dot above", "", "خـ ـخـ ـخ"],
        ["د", "dāl", "d — never joins left", "", "د ـد"],
        ["ذ", "dhāl", "dh — 'th' in 'this' · never joins left", "pronounced d or z", "ذ ـذ"],
        ["جَدِيد", "jadīd", "new", "جديد · gidīd"],
        ["دَجَاج", "dajāj", "chicken", "فراخ · firākh"],
        ["حَدِيث", "ḥadīth", "modern / conversation"],
        ["تَاج", "tāj", "crown"],
        ["بَحْث", "baḥth", "research / search"],
        ["حَبِيبِي", "ḥabībī", "my darling / my dear"],
        ["خَبِيث", "khabīth", "wicked / nasty"],
        ["ذَيْب", "dhayb", "wolf (spoken form)", "ديب · dīb"]
      ]
    },
    {
      id: "f03", title: "Non-joiners & Teeth", ar: "ر ز و س ش",
      goal: "Read ر ز و and the 'teeth' letters س ش.",
      lesson: [
        ["h", "Three more non-joiners"],
        ["p", "ر (rāʾ), ز (zāy) and و (wāw) dip below the line and never join to the next letter. That makes six non-joiners in total: ا د ذ ر ز و. Learn this list — it explains most gaps inside words."],
        ["p", "ر is a tapped r, like the 'tt' in American 'butter', or a Spanish r. و is w as a consonant, or long ū as a vowel."],
        ["h", "The teeth: س and ش"],
        ["p", "س (sīn) looks like three little teeth: ـسـ. Add three dots on top and you get ش (shīn) = sh."],
        ["table", ["Letter", "Start", "Middle", "End", "Sound"], [
          ["ر", "ر", "ـر", "ـر", "r (tapped)"],
          ["ز", "ز", "ـز", "ـز", "z"],
          ["و", "و", "ـو", "ـو", "w / ū"],
          ["س", "سـ", "ـسـ", "ـس", "s"],
          ["ش", "شـ", "ـشـ", "ـش", "sh"]
        ]],
        ["tip", "ر and ز look like ذ and د with a longer tail. Tail dips below the line → r/z. Sits on the line → d/dh."],
        ["ex", "دَرْس", "dars", "lesson"],
        ["ex", "وَزِير", "wazīr", "minister"]
      ],
      cards: [
        ["ر", "rāʾ", "r — tapped · never joins left", "", "ر ـر"],
        ["ز", "zāy", "z — never joins left", "", "ز ـز"],
        ["و", "wāw", "w or long ū — never joins left", "", "و ـو"],
        ["س", "sīn", "s — three teeth", "", "سـ ـسـ ـس"],
        ["ش", "shīn", "sh — teeth + 3 dots", "", "شـ ـشـ ـش"],
        ["وَرْد", "ward", "roses"],
        ["دَرْس", "dars", "lesson"],
        ["سَرِير", "sarīr", "bed"],
        ["وَزِير", "wazīr", "minister"],
        ["بَيْرُوت", "bayrūt", "Beirut", "بيروت · bērūt"],
        ["رُزّ", "ruzz", "rice", "رز · rozz"],
        ["شَيْء", "shayʾ", "thing", "حاجة · ḥāga"],
        ["سُور", "sūr", "wall (of a city)"]
      ]
    },
    {
      id: "f04", title: "The Heavy Letters", ar: "الحُرُوف المُفَخَّمَة",
      goal: "Read and pronounce the emphatic letters and ع / غ.",
      lesson: [
        ["h", "What makes a letter 'heavy'"],
        ["p", "Arabic has four emphatic (heavy) consonants: ص ض ط ظ. Say s, d, t or dh, but pull the back of your tongue down and back, as if you were saying 'aw'. They darken the vowels next to them — صَبَاح sounds like 'ṣɑbɑḥ', not 'sabah'."],
        ["table", ["Heavy", "Light partner", "Sound"], [
          ["ص", "س", "heavy s"],
          ["ض", "د", "heavy d"],
          ["ط", "ت", "heavy t"],
          ["ظ", "ذ", "heavy dh"]
        ]],
        ["p", "ض is so typical of Arabic that the language is called لُغَة الضَّاد — 'the language of ḍād'."],
        ["h", "ع and غ"],
        ["p", "ع (ʿayn) is a voiced squeeze of the throat — like the start of a gag, with voice. Most learners need weeks to get it. Keep trying; just don't skip it."],
        ["p", "غ (ghayn) is the same shape with a dot, and sounds like a gargled French r."],
        ["tip", "Write ʿ (a small reversed comma) for ع in your notes. It reminds you it's a real consonant, not a vowel."],
        ["ex", "عَرَبِيّ", "ʿarabiyy", "Arab / Arabic"],
        ["ex", "صَبَاح", "ṣabāḥ", "morning"]
      ],
      cards: [
        ["ص", "ṣād", "ṣ — heavy s", "", "صـ ـصـ ـص"],
        ["ض", "ḍād", "ḍ — heavy d", "", "ضـ ـضـ ـض"],
        ["ط", "ṭāʾ", "ṭ — heavy t", "", "طـ ـطـ ـط"],
        ["ظ", "ẓāʾ", "ẓ — heavy 'th' (this)", "pronounced heavy z", "ظـ ـظـ ـظ"],
        ["ع", "ʿayn", "ʿ — voiced throat squeeze", "", "عـ ـعـ ـع"],
        ["غ", "ghayn", "gh — gargled, like French r", "", "غـ ـغـ ـغ"],
        ["صَبَاح", "ṣabāḥ", "morning"],
        ["طَبِيب", "ṭabīb", "doctor", "دكتور · duktūr"],
        ["عَرَبِيّ", "ʿarabiyy", "Arab / Arabic", "عربي · ʿarabi"],
        ["غَرِيب", "gharīb", "strange / stranger"],
        ["عِيد", "ʿīd", "festival / holiday"],
        ["طَيِّب", "ṭayyib", "good / kind", "طيب · ṭayyib — also 'OK'"],
        ["ضَيْف", "ḍayf", "guest"],
        ["ظَرْف", "ẓarf", "envelope / circumstance"]
      ]
    },
    {
      id: "f05", title: "The Last Letters", ar: "ف ق ك ل م ه",
      goal: "Finish the alphabet, plus ة, ء and ى.",
      lesson: [
        ["h", "Six common letters"],
        ["p", "ف (fāʾ) has one dot; ق (qāf) has two dots and a deeper tail. ق is a k from far back in the throat."],
        ["p", "ك (kāf) is k. ل (lām) is l. م (mīm) is m. ه (hāʾ) is the soft English h — very different from ح."],
        ["table", ["Letter", "Start", "Middle", "End", "Sound"], [
          ["ف", "فـ", "ـفـ", "ـف", "f"],
          ["ق", "قـ", "ـقـ", "ـق", "q — deep k"],
          ["ك", "كـ", "ـكـ", "ـك", "k"],
          ["ل", "لـ", "ـلـ", "ـل", "l"],
          ["م", "مـ", "ـمـ", "ـم", "m"],
          ["ه", "هـ", "ـهـ", "ـه", "h (soft)"]
        ]],
        ["h", "Three special symbols"],
        ["p", "ة (tāʾ marbūṭa) only appears at the end of a word, usually on feminine nouns. You say it as '-a'."],
        ["p", "ء (hamza) is a glottal stop — the catch in 'uh-oh'. It often sits on a 'seat': أ إ ؤ ئ."],
        ["p", "ى (alif maqṣūra) looks like ي without dots and is said like a long ā, but only at the end of a word: مُسْتَشْفَى."],
        ["tip", "ل + ا always merge into one shape: لا (lā = no). You'll see it everywhere."],
        ["ex", "كِتَاب", "kitāb", "book"],
        ["ex", "مَدْرَسَة", "madrasa", "school"]
      ],
      cards: [
        ["ف", "fāʾ", "f — 1 dot above", "", "فـ ـفـ ـف"],
        ["ق", "qāf", "q — deep k from the throat · 2 dots", "usually a glottal stop ʾ", "قـ ـقـ ـق"],
        ["ك", "kāf", "k — as in 'kite'", "", "كـ ـكـ ـك"],
        ["ل", "lām", "l — as in 'lemon'", "", "لـ ـلـ ـل · لا = lām + alif"],
        ["م", "mīm", "m — as in 'moon'", "", "مـ ـمـ ـم"],
        ["ه", "hāʾ", "h — soft, as in 'hat'", "", "هـ ـهـ ـه"],
        ["ة", "tāʾ marbūṭa", "-a ending · usually feminine", "", "مَدْرَسَة · madrasa"],
        ["ء", "hamza", "ʾ — glottal stop ('uh-oh')", "", "أ إ ؤ ئ · on a seat"],
        ["ى", "alif maqṣūra", "ā at the end of a word", "", "مُسْتَشْفَى · mustashfā"],
        ["قَلَم", "qalam", "pen", "قلم · ʾalam"],
        ["كِتَاب", "kitāb", "book"],
        ["لَيْل", "layl", "night", "ليل · lēl"],
        ["مَلِك", "malik", "king"],
        ["فِيل", "fīl", "elephant"],
        ["هُنَا", "hunā", "here", "هنا · hina"],
        ["مَدْرَسَة", "madrasa", "school"],
        ["سَمَاء", "samāʾ", "sky", "سما · sama"],
        ["لَا", "lā", "no", "لأ · laʾ"]
      ]
    },
    {
      id: "f06", title: "Short Vowels & Signs", ar: "الحَرَكَات",
      goal: "Read the vowel marks, sukūn and shadda.",
      lesson: [
        ["h", "Three short vowels"],
        ["p", "Short vowels are small marks written above or below a consonant. Each mark is said AFTER its letter."],
        ["table", ["Mark", "Name", "Sound", "Example"], [
          ["بَ", "fatḥa", "a", "ba"],
          ["بِ", "kasra", "i", "bi"],
          ["بُ", "ḍamma", "u", "bu"]
        ]],
        ["h", "Sukūn and shadda"],
        ["p", "Sukūn ( ْ ) is a little circle meaning 'no vowel here': مِنْ = min, not mina."],
        ["p", "Shadda ( ّ ) doubles a consonant — you hold it slightly longer. It changes meaning: دَرَسَ (darasa, he studied) vs دَرَّسَ (darrasa, he taught)."],
        ["tip", "Shadda can carry a vowel too: a fatḥa sits on top of it ( َّ ), a kasra sits under it or just under the shadda ( ِّ )."],
        ["ex", "كَتَبَ", "kataba", "he wrote"],
        ["ex", "مُدَرِّس", "mudarris", "teacher"]
      ],
      cards: [
        ["بَ", "ba", "fatḥa — short a (stroke above)"],
        ["بِ", "bi", "kasra — short i (stroke below)"],
        ["بُ", "bu", "ḍamma — short u (tiny wāw above)"],
        ["بْ", "b", "sukūn — no vowel"],
        ["بّ", "bb", "shadda — doubled consonant"],
        ["كَتَبَ", "kataba", "he wrote — three fatḥas"],
        ["كُتُب", "kutub", "books — ḍammas"],
        ["مِنْ", "min", "from — kasra + sukūn"],
        ["دَرْس", "dars", "lesson — sukūn on r"],
        ["دَرَسَ", "darasa", "he studied"],
        ["دَرَّسَ", "darrasa", "he taught — shadda changes meaning"],
        ["مُدَرِّس", "mudarris", "teacher", "مدرّس · mudarris"]
      ]
    },
    {
      id: "f07", title: "Long Vowels, Tanwīn & Hamza", ar: "المَدّ والتَّنْوِين",
      goal: "Tell short from long vowels and read endings like -an, -in, -un.",
      lesson: [
        ["h", "Long vowels are real letters"],
        ["p", "A short vowel mark + a matching letter makes a long vowel. Hold it twice as long. Length changes meaning: جَمَل (jamal, camel) vs جَمَال (jamāl, beauty)."],
        ["table", ["Write", "Sound", "Built from"], [
          ["بَا", "bā", "fatḥa + ا"],
          ["بِي", "bī", "kasra + ي"],
          ["بُو", "bū", "ḍamma + و"]
        ]],
        ["h", "Tanwīn: the 'n' endings"],
        ["p", "A doubled vowel mark at the end of a word adds an n sound: -an, -in, -un. In formal Arabic it marks an indefinite noun: كِتَابٌ = 'a book'. -an usually gets an extra alif: شُكْرًا."],
        ["h", "Hamza seats and madda"],
        ["p", "Hamza (ء) sits on alif (أ / إ), wāw (ؤ) or a dotless yāʾ (ئ) depending on the vowels around it. Hamza + long ā is written آ (alif madda)."],
        ["tip", "In daily speech, people drop most -un/-in endings. You'll still hear -an all the time in fixed words like shukran, ahlan, marḥaban."],
        ["ex", "جَمَل / جَمَال", "jamal / jamāl", "camel / beauty"],
        ["ex", "شُكْرًا", "shukran", "thank you"]
      ],
      cards: [
        ["بَا", "bā", "long ā — fatḥa + alif"],
        ["بِي", "bī", "long ī — kasra + yāʾ"],
        ["بُو", "bū", "long ū — ḍamma + wāw"],
        ["جَمَل", "jamal", "camel — short a", "جمل · gamal"],
        ["جَمَال", "jamāl", "beauty — long ā", "جمال · gamāl"],
        ["بًا", "ban", "tanwīn fatḥ — '-an'"],
        ["بٍ", "bin", "tanwīn kasr — '-in'"],
        ["بٌ", "bun", "tanwīn ḍamm — '-un'"],
        ["كِتَابٌ", "kitābun", "a book (indefinite)"],
        ["شُكْرًا", "shukran", "thank you"],
        ["آ", "ʾā", "alif madda — hamza + long ā"],
        ["سُؤَال", "suʾāl", "question", "سؤال · suʾāl"],
        ["مَسَاء", "masāʾ", "evening", "مسا · masa"],
        ["أَنَا", "anā", "I — hamza on alif", "أنا · ana"]
      ]
    },
    {
      id: "f08", title: "'The': Sun & Moon Letters", ar: "الحُرُوف الشَّمْسِيَّة والقَمَرِيَّة",
      goal: "Use al- (the) and pronounce it correctly.",
      lesson: [
        ["h", "One word for 'the'"],
        ["p", "Arabic 'the' is the prefix الـ (al-), joined to the noun: بَيْت (a house) → الْبَيْت (the house). It never changes for gender or number."],
        ["h", "Sun letters swallow the l"],
        ["p", "Before 14 'sun letters', the l disappears and the next consonant doubles: الشَّمْس = ash-shams (not al-shams). The l is still written, just not said. The shadda on the next letter is your clue."],
        ["table", ["Sun letters (l is silent)", "Moon letters (l is said)"], [
          ["ت ث د ذ ر ز", "ا ب ج ح خ ع غ"],
          ["س ش ص ض ط ظ", "ف ق ك م ه و ي"],
          ["ل ن", ""]
        ]],
        ["tip", "Trick: the sun letters are all made with the tip of the tongue — the same place as l. That's why the l merges into them."],
        ["h", "Linking: the a- of al- drops"],
        ["p", "After a vowel, the a of al- falls away: فِي + الْبَيْت = fī l-bayt (in the house)."],
        ["ex", "الشَّمْس", "ash-shams", "the sun (sun letter)"],
        ["ex", "الْقَمَر", "al-qamar", "the moon (moon letter)"]
      ],
      cards: [
        ["الشَّمْس", "ash-shams", "the sun — sun letter"],
        ["الْقَمَر", "al-qamar", "the moon — moon letter"],
        ["الْبَيْت", "al-bayt", "the house — moon"],
        ["الدَّرْس", "ad-dars", "the lesson — sun"],
        ["الْكِتَاب", "al-kitāb", "the book — moon"],
        ["النُّور", "an-nūr", "the light — sun"],
        ["الرَّجُل", "ar-rajul", "the man — sun", "الراجل · ir-rāgil"],
        ["الْوَلَد", "al-walad", "the boy — moon"],
        ["السَّيَّارَة", "as-sayyāra", "the car — sun", "العربية · il-ʿarabiyya"],
        ["الْمَدِينَة", "al-madīna", "the city — moon"],
        ["اللُّغَة", "al-lugha", "the language — sun"],
        ["الْعَرَبِيَّة", "al-ʿarabiyya", "Arabic (the language) — moon"],
        ["فِي الْبَيْت", "fī l-bayt", "in the house — a- drops"]
      ]
    },
    {
      id: "f09", title: "Numbers & Digits", ar: "الأَرْقَام",
      goal: "Count 0–10 and read Eastern Arabic digits.",
      lesson: [
        ["h", "Two sets of digits"],
        ["p", "The digits used in English (0123…) are called 'Arabic numerals' because Europe learned them from Arabic. In Egypt, the Gulf and much of the Middle East, the Eastern digits are used every day: ٠١٢٣٤٥٦٧٨٩."],
        ["table", ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"], [
          ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"]
        ]],
        ["tip", "Careful: ٥ (5) looks like a zero, and ٠ (0) is just a dot. ٦ (6) looks like a 7 and ٧ (7) looks like a V."],
        ["h", "Numbers read left → right"],
        ["p", "Even inside right-to-left text, multi-digit numbers are written and read left to right: ٢٠٢٦ = 2026."],
        ["ex", "٣ · ثَلَاثَة", "thalātha", "three"]
      ],
      cards: [
        ["٠ · صِفْر", "ṣifr", "0 — zero"],
        ["١ · وَاحِد", "wāḥid", "1 — one"],
        ["٢ · اِثْنَان", "ithnān", "2 — two", "اتنين · itnēn"],
        ["٣ · ثَلَاثَة", "thalātha", "3 — three", "تلاتة · talāta"],
        ["٤ · أَرْبَعَة", "arbaʿa", "4 — four"],
        ["٥ · خَمْسَة", "khamsa", "5 — five"],
        ["٦ · سِتَّة", "sitta", "6 — six"],
        ["٧ · سَبْعَة", "sabʿa", "7 — seven"],
        ["٨ · ثَمَانِيَة", "thamāniya", "8 — eight", "تمانية · tamanya"],
        ["٩ · تِسْعَة", "tisʿa", "9 — nine"],
        ["١٠ · عَشَرَة", "ʿashara", "10 — ten"],
        ["٢٠٢٦", "alfān wa-sitta wa-ʿishrūn", "2026 — read left → right"]
      ]
    }
  ]
});
