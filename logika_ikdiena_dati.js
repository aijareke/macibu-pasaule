if (typeof KRATUVE !== 'undefined') {
    KRATUVE.logika = {
        nosaukums: "Loģika un pētniecība",
        temas: [
            {
                id: "liekais",
                nosaukums: "Kas ir lieks?",
                ikona: "🚫",
                apraksts: "Atrodi priekšmetu, kas neiederas grupā (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KAS IR LIEKS?", simbols: "🍎  🍌  🚗", varianti: ["🚗", "🍎"], pareiza: "🚗" },
                    { limenis: 1, jautajums: "KAS IR LIEKS?", simbols: "🐕  🐈  ⚽", varianti: ["⚽", "🐕"], pareiza: "⚽" },
                    { limenis: 1, jautajums: "KAS IR LIEKS?", simbols: "👟  🧥  🍦", varianti: ["🍦", "👟"], pareiza: "🍦" },
                    { limenis: 1, jautajums: "KAS IR LIEKS?", simbols: "✏️  📚  🍌", varianti: ["🍌", "📚"], pareiza: "🍌" },
                    { limenis: 2, jautajums: "KURŠ NAV DZĪVNIEKS?", simbols: "🔎", varianti: ["🌳", "🐕", "🐈", "🐇"], pareiza: "🌳" },
                    { limenis: 2, jautajums: "KURŠ NAV AUGLIS?", simbols: "🔎", varianti: ["🥕", "🍎", "🍌", "🍐"], pareiza: "🥕" },
                    { limenis: 2, jautajums: "KURŠ NAV TRANSPORTS?", simbols: "🔎", varianti: ["🏠", "🚗", "🚌", "🚂"], pareiza: "🏠" },
                    { limenis: 2, jautajums: "KURŠ NAV APĢĒRBS?", simbols: "🔎", varianti: ["🥄", "👕", "👖", "🧥"], pareiza: "🥄" },
                    { limenis: 3, jautajums: "KAS NEIEDERAS? (Mēbeles)", simbols: "🪑", varianti: ["Zīmulis", "Galds", "Krēsls", "Gulta"], pareiza: "Zīmulis" },
                    { limenis: 3, jautajums: "KAS NEIEDERAS? (Putni)", simbols: "🐦", varianti: ["Varde", "Pūce", "Gailis", "Ērglis"], pareiza: "Varde" },
                    { limenis: 3, jautajums: "KAS NEIEDERAS? (Ziemas lietas)", simbols: "❄️", varianti: ["Peldkostīms", "Cimdi", "Šalle", "Ragavas"], pareiza: "Peldkostīms" },
                    { limenis: 3, jautajums: "KAS NEIEDERAS? (Virtuves trauki)", simbols: "🍽️", varianti: ["Spilvens", "Šķīvis", "Krūze", "Karote"], pareiza: "Spilvens" }
                ]
            },
            {
                id: "secibas",
                nosaukums: "Turpini rindu!",
                ikona: "🔄",
                apraksts: "Atrodi nākamo simbolu virknē (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "TURPINI: 🔴  🔵  🔴  🔵  ...", simbols: "🔄", varianti: ["🔴", "🔵"], pareiza: "🔴" },
                    { limenis: 1, jautajums: "TURPINI: 🍎  🍌  🍎  🍌  ...", simbols: "🔄", varianti: ["🍎", "🍌"], pareiza: "🍎" },
                    { limenis: 1, jautajums: "TURPINI: ⭐  🌙  ⭐  🌙  ...", simbols: "🔄", varianti: ["⭐", "🌙"], pareiza: "⭐" },
                    { limenis: 1, jautajums: "TURPINI: 🐕  🐕  🐈  🐕  🐕  ...", simbols: "🔄", varianti: ["🐈", "🐕"], pareiza: "🐈" },
                    { limenis: 2, jautajums: "TURPINI: 🔺  🟢  🟨  🔺  🟢  ...", simbols: "🔄", varianti: ["🟨", "🔺", "🟢"], pareiza: "🟨" },
                    { limenis: 2, jautajums: "TURPINI: ☀️  ☁️  🌧️  ☀️  ☁️  ...", simbols: "🔄", varianti: ["🌧️", "☀️", "☁️"], pareiza: "🌧️" },
                    { limenis: 2, jautajums: "TURPINI: 1  2  3  1  2  ...", simbols: "🔄", varianti: ["3", "1", "2"], pareiza: "3" },
                    { limenis: 2, jautajums: "TURPINI: ⬆️  ➡️  ⬇️  ⬅️  ⬆️  ...", simbols: "🔄", varianti: ["➡️", "⬇️", "⬅️"], pareiza: "➡️" },
                    { limenis: 3, jautajums: "TURPINI SKAITĻUS: 2,  4,  6,  ...", simbols: "🔢", varianti: ["8", "7", "9", "10"], pareiza: "8" },
                    { limenis: 3, jautajums: "TURPINI SKAITĻUS: 5,  10,  15,  ...", simbols: "🔢", varianti: ["20", "16", "25", "18"], pareiza: "20" },
                    { limenis: 3, jautajums: "TURPINI SKAITĻUS: 10,  9,  8,  ...", simbols: "🔢", varianti: ["7", "6", "9", "5"], pareiza: "7" },
                    { limenis: 3, jautajums: "KAS SEKO PĒC PAVASARA?", simbols: "🌸", varianti: ["Vasara", "Ziema", "Rudens", "Janvāris"], pareiza: "Vasara" }
                ]
            },
            {
                id: "daba",
                nosaukums: "Daba un gadalaiki",
                ikona: "🌿",
                apraksts: "Dzīvnieki, augi un gadalaiku pazīmes (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KURŠ DZĪVO MEŽĀ?", simbols: "🌲", varianti: ["🦊", "🐄"], pareiza: "🦊" },
                    { limenis: 1, jautajums: "KURŠ PELDA ŪDENĪ?", simbols: "🌊", varianti: ["🐟", "🐦"], pareiza: "🐟" },
                    { limenis: 1, jautajums: "KAD KRĪT SNIEGS?", simbols: "❄️", varianti: ["Ziemā", "Vasarā"], pareiza: "Ziemā" },
                    { limenis: 1, jautajums: "KUR AUG ĀBOLI?", simbols: "🍎", varianti: ["Kokā", "Zemē"], pareiza: "Kokā" },
                    { limenis: 2, jautajums: "KURŠ IR MĀJDZĪVNIEKS?", simbols: "🏠", varianti: ["Govs", "Vilks", "Lācis"], pareiza: "Govs" },
                    { limenis: 2, jautajums: "KAD KOKIEM KRĪT DZELTENAS LAPAS?", simbols: "🍂", varianti: ["Rudenī", "Pavasarī", "Vasarā"], pareiza: "Rudenī" },
                    { limenis: 2, jautajums: "KURŠ GUĻ ZIEMAS MIEGĀ?", simbols: "💤", varianti: ["Lācis", "Zaķis", "Vilks"], pareiza: "Lācis" },
                    { limenis: 2, jautajums: "KAS VAJADZĪGS AUGAM, LAI AUGTU?", simbols: "🌱", varianti: ["Ūdens un saule", "Sniegs un ledus", "Konfektes"], pareiza: "Ūdens un saule" },
                    { limenis: 3, jautajums: "KURŠ IR SKUJOKS (zaļš arī ziemā)?", simbols: "🌲", varianti: ["Egle", "Bērzs", "Ozols", "Liepa"], pareiza: "Egle" },
                    { limenis: 3, jautajums: "KURŠ IR KUKAINIS?", simbols: "🔎", varianti: ["Bite", "Varde", "Zivs", "Pele"], pareiza: "Bite" },
                    { limenis: 3, jautajums: "KĀDĀ KRĀSĀ IR ZAĶA KAŽOKS ZIEMĀ?", simbols: "🐇", varianti: ["Baltā", "Zaļā", "Zilā", "Melnā"], pareiza: "Baltā" },
                    { limenis: 3, jautajums: "KAS PARĀDĀS DEBESĪS PĒC LIETUS UN SAULES?", simbols: "🌦️", varianti: ["Varavīksne", "Sniegpārsla", "Zvaigznes", "Migla"], pareiza: "Varavīksne" }
                ]
            },
            {
                id: "petnieciba",
                nosaukums: "Pētniecība un īpašības",
                ikona: "🔬",
                apraksts: "Smags vai viegls, karsts vai auksts (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KURŠ IR SMAGĀKS?", simbols: "⚖️", varianti: ["🐘", "🪶"], pareiza: "🐘" },
                    { limenis: 1, jautajums: "KURŠ IR KARSTS?", simbols: "🌡️", varianti: ["🔥", "🧊"], pareiza: "🔥" },
                    { limenis: 1, jautajums: "KURŠ IR SALDS?", simbols: "👅", varianti: ["🍰", "🍋"], pareiza: "🍰" },
                    { limenis: 1, jautajums: "KURŠ IR ĀTRĀKS?", simbols: "🏁", varianti: ["🚗", "🐢"], pareiza: "🚗" },
                    { limenis: 2, jautajums: "KAS NOTIKS AR LEDU SILTĀ ISTABĀ?", simbols: "🧊", varianti: ["Izkusīs", "Sasalst vēl vairāk", "Aizlidos"], pareiza: "Izkusīs" },
                    { limenis: 2, jautajums: "KAS NOGRAIMS ŪDENĪ?", simbols: "💧", varianti: ["Akmens", "Koka lapa", "Putna spalva"], pareiza: "Akmens" },
                    { limenis: 2, jautajums: "AR KO MĒRA TEMPERATŪRU?", simbols: "🤒", varianti: ["Ar termometru", "Ar lineālu", "Ar pulksteni"], pareiza: "Ar termometru" },
                    { limenis: 2, jautajums: "KURŠ PRIEKŠMETS IR MĪKSTS?", simbols: "✋", varianti: ["Spilvens", "Ķieģelis", "Karote"], pareiza: "Spilvens" },
                    { limenis: 3, jautajums: "NO KĀ IEGŪST MEDU?", simbols: "🍯", varianti: ["No bitēm", "No govīm", "No vistām", "No kokiem"], pareiza: "No bitēm" },
                    { limenis: 3, jautajums: "NO KĀ GATAVO SIERU UN SVIESTU?", simbols: "🧀", varianti: ["No piena", "No miltiem", "No āboliem", "No cukura"], pareiza: "No piena" },
                    { limenis: 3, jautajums: "KĀPĒC NAKTS IR TUMŠA?", simbols: "🌙", varianti: ["Jo nespīd saule", "Jo līst lietus", "Jo pūš vējš", "Jo ir ziema"], pareiza: "Jo nespīd saule" },
                    { limenis: 3, jautajums: "KURŠ METĀLS PIEVELK NAGLAS?", simbols: "🧲", varianti: ["Magnēts", "Koks", "Plastmasa", "Papīrs"], pareiza: "Magnēts" }
                ]
            }
        ]
    };
        KRATUVE.ikdiena = {
        nosaukums: "Ikdienas prasmes",
        temas: [
            {
                id: "ikdiena_top",
                nosaukums: "Sadaļa vēl tiek būvēta",
                ikona: "🚧",
                apraksts: "Jaunie uzdevumi drīz tiks pievienoti!",
                uzdevumi: []
            }
        ]
    };

}
