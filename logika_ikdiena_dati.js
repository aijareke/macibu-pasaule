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
                id: "drosiba",
                nosaukums: "Drošība uz ielas un mājās",
                ikona: "🚦",
                apraksts: "Luksofors, ceļa šķērsošana un bīstami priekšmeti (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "SARKANA GAISMA LUKSOFORĀ:", simbols: "🔴", varianti: ["STĀVI!", "EJ!"], pareiza: "STĀVI!" },
                    { limenis: 1, jautajums: "ZAĻA GAISMA LUKSOFORĀ:", simbols: "🟢", varianti: ["EJ!", "STĀVI!"], pareiza: "EJ!" },
                    { limenis: 1, jautajums: "KUR DRĪKST ŠĶĒRSOT IELU?", simbols: "🛣️", varianti: ["Pa gājēju pāreju", "Jebkurā vietā"], pareiza: "Pa gājēju pāreju" },
                    { limenis: 1, jautajums: "KURŠ PRIEKŠMETS IR BĪSTAMS?", simbols: "⚠️", varianti: ["🔪 Ass nazis", "🧸 Mīksts lācītis"], pareiza: "🔪 Ass nazis" },
                    { limenis: 2, jautajums: "KO DARA PIE GĀJĒJU PĀREJAS PIRMS IEŠANAS?", simbols: "👀", varianti: ["Paskatās pa kreisi un pa labi", "Skrien pāri ar aizvērtām acīm", "Spēlējas ar bumbu"], pareiza: "Paskatās pa kreisi un pa labi" },
                    { limenis: 2, jautajums: "KO LIEK GALVĀ, BRAUCOT AR RITENI?", simbols: "🚲", varianti: ["Ķiveri", "Saulesbrilles", "Šalli"], pareiza: "Ķiveri" },
                    { limenis: 2, jautajums: "KO VELK TUMSĀ PIE APĢĒRBA?", simbols: "🌙", varianti: ["Atstarotāju", "Čības", "Peldkostīmu"], pareiza: "Atstarotāju" },
                    { limenis: 2, jautajums: "VAI DRĪKST AIZTIKT KARSTU PLĪTI?", simbols: "🔥", varianti: ["Nē, var apdedzināties", "Jā, vienmēr", "Tikai ar slapjām rokām"], pareiza: "Nē, var apdedzināties" },
                    { limenis: 3, jautajums: "KĀDS IR VIENOTAIS GLĀBŠANAS TĀLRUNIS?", simbols: "📞", varianti: ["112", "999", "000", "555"], pareiza: "112" },
                    { limenis: 3, jautajums: "KO DARĪT, JA PAZŪDI VEIKALĀ?", simbols: "🏪", varianti: ["Palikt uz vietas un lūgt palīdzību pārdevējam", "Skriet ārā uz ielas", "Paslēpties zem galda", "Raudāt un bēgt prom"], pareiza: "Palikt uz vietas un lūgt palīdzību pārdevējam" },
                    { limenis: 3, jautajums: "VAI DRĪKST ATVĒRT DURVIS SVEŠINIEKAM?", simbols: "🚪", varianti: ["Nē, nekad", "Jā, ja viņš pasmaida", "Jā, ja viņš piedāvā konfekti", "Vienmēr"], pareiza: "Nē, nekad" },
                    { limenis: 3, jautajums: "KO DARĪT, JA REDZI SVEŠAS ZĀLES VAI TABLETES?", simbols: "💊", varianti: ["Neaiztikt un pateikt pieaugušajam", "Apēst, ja ir smukas", "Iedot draugam", "Ielikt kabatā"], pareiza: "Neaiztikt un pateikt pieaugušajam" }
                ]
            },
            {
                id: "higiena",
                nosaukums: "Higiēna un veselība",
                ikona: "🧼",
                apraksts: "Tīrība, zobu kopšana un veselīgi ieradumi (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KO DARĀM PIRMS ĒŠANAS?", simbols: "🍽️", varianti: ["Mazgājam rokas", "Ejam gulēt"], pareiza: "Mazgājam rokas" },
                    { limenis: 1, jautajums: "AR KO TĪRA ZOBUS?", simbols: "🦷", varianti: ["Ar zobu birsti un pastu", "Ar karoti"], pareiza: "Ar zobu birsti un pastu" },
                    { limenis: 1, jautajums: "KAS IR VESELĪGĀKS?", simbols: "🥗", varianti: ["🍎 Ābols", "🍬 Konfektes"], pareiza: "🍎 Ābols" },
                    { limenis: 1, jautajums: "KO VELKAM, KAD ĀRĀ LĪST LIETUS?", simbols: "🌧️", varianti: ["Gumijas zābakus un lietusmēteli", "Sandales un šortus"], pareiza: "Gumijas zābakus un lietusmēteli" },
                    { limenis: 2, jautajums: "CIK REIZES DIENĀ JĀTĪRA ZOBI?", simbols: "🪥", varianti: ["2 reizes (no rīta un vakarā)", "1 reizi nedēļā", "Nekad"], pareiza: "2 reizes (no rīta un vakarā)" },
                    { limenis: 2, jautajums: "KO DARĀM PĒC TUALETES APMEKLĒJUMA?", simbols: "🚻", varianti: ["Mazgājam rokas ar ziepēm", "Uzreiz ejam ēst", "Noslaukām rokas biksēs"], pareiza: "Mazgājam rokas ar ziepēm" },
                    { limenis: 2, jautajums: "KO DARĀM, KAD ŠĶAUDĀM VAI KLEPOJAM?", simbols: "🤧", varianti: ["Aizsedzam muti ar salveti vai elkoni", "Šķaudām citam virsū", "Neko nedarām"], pareiza: "Aizsedzam muti ar salveti vai elkoni" },
                    { limenis: 2, jautajums: "KO VELKAM ZIEMĀ, KAD IR SALA LAIKS?", simbols: "❄️", varianti: ["Siltu jaku, cepuri, šalli un cimdus", "T-kreklu", "Tikai zeķes"], pareiza: "Siltu jaku, cepuri, šalli un cimdus" },
                    { limenis: 3, jautajums: "KUR JĀVĒRŠAS, JA ĻOTI SĀP ZOBS?", simbols: "🦷", varianti: ["Pie zobārsta", "Pie friziera", "Veikalā", "Bibliotēkā"], pareiza: "Pie zobārsta" },
                    { limenis: 3, jautajums: "KAS JĀDZER VISVAIRĀK, LAI BŪTU VESELS?", simbols: "💧", varianti: ["Tīrs ūdens", "Salda limonāde", "Kafija", "Sīrups"], pareiza: "Tīrs ūdens" },
                    { limenis: 3, jautajums: "KĀPĒC VAJADZĪGS MIEGS UN ATPŪTA?", simbols: "🛌", varianti: ["Lai atjaunotu spēkus un augtu", "Lai nebūtu jāmācās", "Lai skatītos televizoru", "Miega nav vajadzīgs"], pareiza: "Lai atjaunotu spēkus un augtu" },
                    { limenis: 3, jautajums: "KO DARĪT AR NETĪRIEM AUGĻIEM PIRMS ĒŠANAS?", simbols: "🍓", varianti: ["Nomazgāt tekošā ūdenī", "Uzreiz apēst", "Noslaucīt piedurknē", "Nolikt atpakaļ"], pareiza: "Nomazgāt tekošā ūdenī" }
                ]
            },
            {
                id: "emocijas",
                nosaukums: "Emocijas un pieklājība",
                ikona: "😊",
                apraksts: "Sajūtu atpazīšana un draudzīga rīcība (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KĀDA EMOCIJA IR ATTĒLĀ?", simbols: "😊", varianti: ["Prieks", "Dusmas"], pareiza: "Prieks" },
                    { limenis: 1, jautajums: "KĀDA EMOCIJA IR ATTĒLĀ?", simbols: "😢", varianti: ["Skumjas", "Prieks"], pareiza: "Skumjas" },
                    { limenis: 1, jautajums: "KĀDA EMOCIJA IR ATTĒLĀ?", simbols: "😠", varianti: ["Dusmas", "Miers"], pareiza: "Dusmas" },
                    { limenis: 1, jautajums: "KO SAKĀM, KAD SAŅEMAM DĀVANU?", simbols: "🎁", varianti: ["Paldies!", "Atā!"], pareiza: "Paldies!" },
                    { limenis: 2, jautajums: "KO SAKĀM NO RĪTA, SASTOPOT SKOLOTĀJU?", simbols: "🏫", varianti: ["Labrīt!", "Arlabunakti!", "Paldies!"], pareiza: "Labrīt!" },
                    { limenis: 2, jautajums: "KO SAKĀM, JA NEJAUŠI KĀDAM UZKĀPĀM UZ KĀJAS?", simbols: "🦶", varianti: ["Atvaino!", "Labrīt!", "Lūdzu!"], pareiza: "Atvaino!" },
                    { limenis: 2, jautajums: "KO DARĪT, JA DRAUGS RAUD?", simbols: "🤝", varianti: ["Pajautāt, kas noticis, un samīļot", "Smieties par viņu", "Pagriezt muguru"], pareiza: "Pajautāt, kas noticis, un samīļot" },
                    { limenis: 2, jautajums: "KO DARĪT, JA ESI ĻOTI SADUSMOJIES?", simbols: "🌬️", varianti: ["Dziļi ieelpot un nomierināties", "Sist un kliegt", "Mest mantas pa gaisu"], pareiza: "Dziļi ieelpot un nomierināties" },
                    { limenis: 3, jautajums: "KĀ PIEKLĀJĪGI PALŪGT ZĪMULI KLASESBIEDRAM?", simbols: "✏️", varianti: ["Lūdzu, vai vari aizdot zīmuli?", "Dod šurp tūlīt!", "Es pats paņemšu bez prasīšanas!", "Man vajag!"], pareiza: "Lūdzu, vai vari aizdot zīmuli?" },
                    { limenis: 3, jautajums: "KO DARĪT, KAD RUNĀ CITS CILVĒKS?", simbols: "👂", varianti: ["Klausīties un nepārtraukt", "Kliegt pa vidu", "Aizbāzt ausis", "Skriet prom"], pareiza: "Klausīties un nepārtraukt" },
                    { limenis: 3, jautajums: "KĀ DALĪTIES AR ROTAĻLIETĀM?", simbols: "🧸", varianti: ["Spēlēties kopā vai pēc kārtas", "Paslēpt visu tikai sev", "Salauzt, lai nevienam netiek", "Atņemt otram"], pareiza: "Spēlēties kopā vai pēc kārtas" },
                    { limenis: 3, jautajums: "KO SAKĀM VAKARĀ PIRMS MIEGA?", simbols: "🌙", varianti: ["Arlabunakti!", "Labrīt!", "Labdien!", "Labu apetīti!"], pareiza: "Arlabunakti!" }
                ]
            },
            {
                id: "dienas_ritms",
                nosaukums: "Dienas ritms un kārtība",
                ikona: "🕒",
                apraksts: "Dienas daļas un kārtība mājās (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "KAD MĒS MOSTAMIES UN BROKASTOJAM?", simbols: "🌅", varianti: ["No rīta", "Naktī"], pareiza: "No rīta" },
                    { limenis: 1, jautajums: "KAD MĒS GUĻAM GULTĀ?", simbols: "🌙", varianti: ["Naktī", "Dienā"], pareiza: "Naktī" },
                    { limenis: 1, jautajums: "KUR JĀLIEK NETĪRĀS ZEĶES?", simbols: "🧦", varianti: ["Veļas grozā", "Zem spilvena"], pareiza: "Veļas grozā" },
                    { limenis: 1, jautajums: "KUR JĀMET PAPĪRA ATKRITUMI?", simbols: "🗑️", varianti: ["Atkritumu grozā", "Uz grīdas"], pareiza: "Atkritumu grozā" },
                    { limenis: 2, jautajums: "KO DARĀM PĒC ROTAĻĀM?", simbols: "🧸", varianti: ["Sakārtojam mantas savās vietās", "Atstājam visu uz grīdas", "Izejam ārā, nekārtojot"], pareiza: "Sakārtojam mantas savās vietās" },
                    { limenis: 2, jautajums: "KUR GLABĀJAM PIENU UN SIERU?", simbols: "🥛", varianti: ["Ledusskapī", "Grāmatu plauktā", "Apavu skapī"], pareiza: "Ledusskapī" },
                    { limenis: 2, jautajums: "KUR LIEKAM APAVUS, IENĀKOT MĀJĀS?", simbols: "👟", varianti: ["Apavu plauktā pie durvīm", "Uz virtuves galda", "Gultā"], pareiza: "Apavu plauktā pie durvīm" },
                    { limenis: 2, jautajums: "KĀDA DIENAS DAĻA SEKO PĒC RĪTA?", simbols: "☀️", varianti: ["Diena", "Nakts", "Vakars"], pareiza: "Diena" },
                    { limenis: 3, jautajums: "KĀDĀ SECĪBĀ DARĀM NO RĪTA?", simbols: "⏰", varianti: ["Pamostamies → mazgājamies → brokastojam", "Brokastojam → guļam → mazgājamies", "Ejam uz skolu → pamostamies", "Vakariņojam → guļam"], pareiza: "Pamostamies → mazgājamies → brokastojam" },
                    { limenis: 3, jautajums: "KUR JĀLIEK GRĀMATAS UN BURTNĪCAS PĒC STUNDAS?", simbols: "🎒", varianti: ["Skolas somā vai plauktā", "Zem krēsla", "Virtuvē pie izlietnes", "Koridorā uz grīdas"], pareiza: "Skolas somā vai plauktā" },
                    { limenis: 3, jautajums: "CIK DIENU IR VIENĀ NEDĒĻĀ?", simbols: "📅", varianti: ["7", "5", "10", "12"], pareiza: "7" },
                    { limenis: 3, jautajums: "KURAS IR BRĪVDIENAS NEDĒĻĀ?", simbols: "🎉", varianti: ["Sestdiena un svētdiena", "Pirmdiena un otrdiena", "Trešdiena un ceturtdiena", "Tikai piektdiena"], pareiza: "Sestdiena un svētdiena" }
                ]
            }
        ]
    };
}
