const KRATUVE = {
    valoda: {
        nosaukums: "Latviešu valoda",
        temas: [
            {
                id: "rakstisana",
                nosaukums: "Burtu rakstīšana",
                ikona: "✍️",
                apraksts: "1. pārvelc • 2. raksti pēc parauga • 3. mazais → lielais",
                tips: "rakstisana",
                uzdevumi: [
                    { burts: "A", vards: "AUTO", simbols: "🚗" },
                    { burts: "Ā", vards: "ĀMURS", simbols: "🔨" },
                    { burts: "B", vards: "BUMBA", simbols: "⚽" }, { burts: "C", vards: "CĀLIS", simbols: "🐤" },
                    { burts: "Č", vards: "ČIEKURS", simbols: "🌲" }, { burts: "D", vards: "DIENA", simbols: "☀️" },
                    { burts: "E", vards: "EZIS", simbols: "🦔" }, { burts: "Ē", vards: "ĒRGLIS", simbols: "🦅" },
                    { burts: "F", vards: "FOTO", simbols: "📷" }, { burts: "G", vards: "GALDS", simbols: "🪑" },
                    { burts: "Ģ", vards: "ĢITĀRA", simbols: "🎸" }, { burts: "H", vards: "HELIKOPTERS", simbols: "🚁" },
                    { burts: "I", vards: "IRBE", simbols: "🐦" }, { burts: "Ī", vards: "ĪKŠĶIS", simbols: "👍" },
                    { burts: "J", vards: "JŪRA", simbols: "🌊" }, { burts: "K", vards: "KAĶIS", simbols: "🐈" },
                    { burts: "Ķ", vards: "ĶIRBIS", simbols: "🎃" }, { burts: "L", vards: "LAPSA", simbols: "🦊" },
                    { burts: "Ļ", vards: "ĻAUDIS", simbols: "👨‍👩‍👧" }, { burts: "M", vards: "MĀJA", simbols: "🏠" },
                    { burts: "N", vards: "NAZIS", simbols: "🔪" }, { burts: "Ņ", vards: "ŅAU", simbols: "🐱" },
                    { burts: "O", vards: "OLA", simbols: "🥚" }, { burts: "P", vards: "PUĶE", simbols: "🌸" },
                    { burts: "R", vards: "RITENIS", simbols: "🚲" }, { burts: "S", vards: "SUNS", simbols: "🐕" },
                    { burts: "Š", vards: "ŠALLE", simbols: "🧣" }, { burts: "T", vards: "TAURENIS", simbols: "🦋" },
                    { burts: "U", vards: "UGUNS", simbols: "🔥" }, { burts: "Ū", vards: "ŪDENS", simbols: "💧" },
                    { burts: "V", vards: "VARDE", simbols: "🐸" }, { burts: "Z", vards: "ZIVS", simbols: "🐟" },
                    { burts: "Ž", vards: "ŽOGS", simbols: "🚧" }
                ]
            },
                                   {
                id: "burtu_elementi",
                nosaukums: "Burtu elementi",
                ikona: "〰️",
                apraksts: "Rakstīto burtu pamatelementi",
                tips: "elementi",
                uzdevumi: [
                    { burts: "a" }, { burts: "b" }, { burts: "c" }, { burts: "d" }, { burts: "e" },
                    { burts: "f" }, { burts: "g" }, { burts: "h" }, { burts: "i" }, { burts: "j" },
                    { burts: "k" }, { burts: "l" }, { burts: "m" }, { burts: "n" }, { burts: "o" },
                    { burts: "p" }, { burts: "r" }, { burts: "s" }, { burts: "t" }, { burts: "u" },
                    { burts: "v" }, { burts: "z" }, { burts: "A" }, { burts: "B" }, { burts: "C" },
                    { burts: "D" }, { burts: "E" }, { burts: "G" }, { burts: "H" }, { burts: "I" },
                    { burts: "K" }, { burts: "L" }, { burts: "M" }, { burts: "N" }, { burts: "O" },
                    { burts: "P" }, { burts: "R" }, { burts: "S" }, { burts: "T" }, { burts: "U" }
                ]
            },
 {
                id: "rakstitie_burti",
                nosaukums: "Rakstīto burtu rakstīšana",
                ikona: "🖋️",
                apraksts: "Augšā lielais, apakšā mazais rakstītais burts: 1. pārvelc • 2. pēc parauga • 3. no atmiņas",
                tips: "rakstitie",
                get uzdevumi() { return KRATUVE.valoda.temas[0].uzdevumi; }
            },
{
                id: "lielie_mazie",
                nosaukums: "Lielie un mazie burti",
                ikona: "🔡",
                apraksts: "Savieno lielo un mazo drukāto burtu (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "Atrodi mazo burtu!", simbols: "A", varianti: ["a", "o"], pareiza: "a" },
                    { limenis: 1, jautajums: "Atrodi mazo burtu!", simbols: "M", varianti: ["m", "s"], pareiza: "m" },
                    { limenis: 1, jautajums: "Atrodi mazo burtu!", simbols: "S", varianti: ["s", "k"], pareiza: "s" },
                    { limenis: 1, jautajums: "Atrodi lielo burtu!", simbols: "e", varianti: ["E", "A"], pareiza: "E" },
                    { limenis: 2, jautajums: "Atrodi mazo burtu!", simbols: "B", varianti: ["b", "d", "p"], pareiza: "b" },
                    { limenis: 2, jautajums: "Atrodi mazo burtu!", simbols: "D", varianti: ["d", "b", "o"], pareiza: "d" },
                    { limenis: 2, jautajums: "Atrodi lielo burtu!", simbols: "g", varianti: ["G", "C", "O"], pareiza: "G" },
                    { limenis: 2, jautajums: "Atrodi lielo burtu!", simbols: "r", varianti: ["R", "P", "B"], pareiza: "R" },
                    { limenis: 3, jautajums: "Atrodi mazo burtu!", simbols: "Š", varianti: ["š", "s", "ž", "č"], pareiza: "š" },
                    { limenis: 3, jautajums: "Atrodi mazo burtu!", simbols: "Ķ", varianti: ["ķ", "k", "ļ", "ņ"], pareiza: "ķ" },
                    { limenis: 3, jautajums: "Atrodi lielo burtu!", simbols: "ģ", varianti: ["Ģ", "G", "Ķ", "Ļ"], pareiza: "Ģ" },
                    { limenis: 3, jautajums: "Atrodi lielo burtu!", simbols: "ž", varianti: ["Ž", "Z", "Š", "Č"], pareiza: "Ž" }
                ]
            },
            {
                id: "rezgis",
                nosaukums: "Burtu režģis",
                ikona: "🔎",
                apraksts: "Atrodi un atzīmē visus prasītos burtus laukumā (12 uzdevumi)",
                tips: "rezgis",
                uzdevumi: [
                    { limenis: 1, jautajums: "Atrodi visus burtus A!", meklejamais: "A", kolonnas: 3, laukums: ["A","O","M","S","A","K","L","E","A"] },
                    { limenis: 1, jautajums: "Atrodi visus burtus M!", meklejamais: "M", kolonnas: 3, laukums: ["K","M","S","M","A","L","O","M","P"] },
                    { limenis: 1, jautajums: "Atrodi visus burtus S!", meklejamais: "S", kolonnas: 3, laukums: ["S","Z","A","K","S","R","S","O","T"] },
                    { limenis: 1, jautajums: "Atrodi visus burtus O!", meklejamais: "O", kolonnas: 3, laukums: ["A","O","U","O","E","I","S","O","M"] },
                    { limenis: 2, jautajums: "Atrodi visus burtus B!", meklejamais: "B", kolonnas: 4, laukums: ["B","D","P","R","K","B","S","D","P","M","B","L"] },
                    { limenis: 2, jautajums: "Atrodi visus burtus K!", meklejamais: "K", kolonnas: 4, laukums: ["M","K","L","T","K","R","S","K","A","P","K","O"] },
                    { limenis: 2, jautajums: "Atrodi visus burtus L!", meklejamais: "L", kolonnas: 4, laukums: ["I","L","T","E","L","A","M","S","T","I","L","L"] },
                    { limenis: 2, jautajums: "Atrodi visus burtus Z!", meklejamais: "Z", kolonnas: 4, laukums: ["S","Z","Ž","E","Z","M","S","K","Ž","Z","A","Z"] },
                    { limenis: 3, jautajums: "Atrodi visus burtus Š!", meklejamais: "Š", kolonnas: 4, laukums: ["S","Š","Ž","Č","Š","S","Z","Š","Č","Š","S","Ž"] },
                    { limenis: 3, jautajums: "Atrodi visus burtus Ķ!", meklejamais: "Ķ", kolonnas: 4, laukums: ["K","Ķ","Ļ","Ņ","Ķ","K","Ģ","Ķ","Ļ","K","Ķ","Ņ"] },
                    { limenis: 3, jautajums: "Atrodi visus burtus Ā!", meklejamais: "Ā", kolonnas: 4, laukums: ["A","Ā","Ē","O","Ā","A","Ī","Ā","E","Ā","A","Ū"] },
                    { limenis: 3, jautajums: "Atrodi visus mazos burtus b!", meklejamais: "b", kolonnas: 4, laukums: ["d","b","p","q","b","d","o","b","p","b","d","a"] }
                ]
            },
            {
                id: "saliec_vardu",
                nosaukums: "Saliec vārdu pa burtiem",
                ikona: "🧱",
                apraksts: "Spied burtus pareizā secībā, lai izveidotu vārdu (12 uzdevumi)",
                tips: "saliec_vardu",
                uzdevumi: [
                    { limenis: 1, jautajums: "Saliec vārdu!", simbols: "🥚", pareiza: "OLA" },
                    { limenis: 1, jautajums: "Saliec vārdu!", simbols: "🏠", pareiza: "MĀJA" },
                    { limenis: 1, jautajums: "Saliec vārdu!", simbols: "🐕", pareiza: "SUNS" },
                    { limenis: 1, jautajums: "Saliec vārdu!", simbols: "🐟", pareiza: "ZIVS" },
                    { limenis: 2, jautajums: "Saliec vārdu!", simbols: "🐈", pareiza: "KAĶIS" },
                    { limenis: 2, jautajums: "Saliec vārdu!", simbols: "🐻", pareiza: "LĀCIS" },
                    { limenis: 2, jautajums: "Saliec vārdu!", simbols: "⚽", pareiza: "BUMBA" },
                    { limenis: 2, jautajums: "Saliec vārdu!", simbols: "☀️", pareiza: "SAULE" },
                    { limenis: 3, jautajums: "Saliec vārdu!", simbols: "🍎", pareiza: "ĀBOLS" },
                    { limenis: 3, jautajums: "Saliec vārdu!", simbols: "🚗", pareiza: "MAŠĪNA" },
                    { limenis: 3, jautajums: "Saliec vārdu!", simbols: "🏫", pareiza: "SKOLA" },
                    { limenis: 3, jautajums: "Saliec vārdu!", simbols: "🎃", pareiza: "ĶIRBIS" }
                ]
            },
            {
                id: "pareizrakstiba",
                nosaukums: "Vārdu lasīšana un pareizrakstība",
                ikona: "📖",
                apraksts: "Izvēlies attēlam atbilstošo vai pareizi uzrakstīto vārdu (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "Izvēlies pareizo vārdu!", simbols: "🐈", varianti: ["KAĶIS", "SUNS"], pareiza: "KAĶIS" },
                    { limenis: 1, jautajums: "Izvēlies pareizo vārdu!", simbols: "🌳", varianti: ["KOKS", "PUĶE"], pareiza: "KOKS" },
                    { limenis: 1, jautajums: "Izvēlies pareizo vārdu!", simbols: "🍞", varianti: ["MAIZE", "PIENS"], pareiza: "MAIZE" },
                    { limenis: 1, jautajums: "Izvēlies pareizo vārdu!", simbols: "🚲", varianti: ["RITENIS", "LAIVA"], pareiza: "RITENIS" },
                    { limenis: 2, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🏠", varianti: ["MĀJA", "MAJA", "MĀJĀ"], pareiza: "MĀJA" },
                    { limenis: 2, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🍎", varianti: ["ĀBOLS", "ABOLS", "ĀBOLIS"], pareiza: "ĀBOLS" },
                    { limenis: 2, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🧣", varianti: ["ŠALLE", "SALLE", "ŠALE"], pareiza: "ŠALLE" },
                    { limenis: 2, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "💧", varianti: ["ŪDENS", "UDENS", "ŪDENIS"], pareiza: "ŪDENS" },
                    { limenis: 3, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "✏️", varianti: ["ZĪMULIS", "ZIMULIS", "ZĪMŪLIS", "SĪMULIS"], pareiza: "ZĪMULIS" },
                    { limenis: 3, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🦔", varianti: ["EZIS", "EŽIS", "ĒZIS", "ESIS"], pareiza: "EZIS" },
                    { limenis: 3, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🚧", varianti: ["ŽOGS", "ZOGS", "ŽOKS", "ŠOGS"], pareiza: "ŽOGS" },
                    { limenis: 3, jautajums: "Kurš vārds ir uzrakstīts pareizi?", simbols: "🎸", varianti: ["ĢITĀRA", "GITĀRA", "ĢITARA", "ĶITĀRA"], pareiza: "ĢITĀRA" }
                ]
            },
            {
                id: "buks",
                nosaukums: "Buka piedzīvojumi",
                ikona: "🐕",
                apraksts: "Lasītprasmes ceļojums kopā ar sunīti Buku (12 posmi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "1. posms: No rīta Buks pamodās un izstaipījās. Kas pamodās?", simbols: "🐕", varianti: ["Buks", "Kaķis"], pareiza: "Buks" },
                    { limenis: 1, jautajums: "2. posms: Virtuvē Bukam bija pilna bļodiņa ar siltu pienu. Ko dzēra Buks?", simbols: "🥛", varianti: ["Pienu", "Ūdeni"], pareiza: "Pienu" },
                    { limenis: 1, jautajums: "3. posms: Pagalmā Buks atrada sarkanu bumbu. Kādā krāsā bija bumba?", simbols: "⚽", varianti: ["Sarkanā", "Zilā"], pareiza: "Sarkanā" },
                    { limenis: 1, jautajums: "4. posms: Pie žoga sēdēja mazs ezis. Ko Buks satika pie žoga?", simbols: "🦔", varianti: ["Ezi", "Lāci"], pareiza: "Ezi" },
                    { limenis: 2, jautajums: "5. posms: Sāka līt lietus. Saimniece paņēma dzeltenu lietussargu. Kāpēc vajadzēja lietussargu?", simbols: "☂️", varianti: ["Jo lija lietus", "Jo spīdēja saule", "Jo sniga sniegs"], pareiza: "Jo lija lietus" },
                    { limenis: 2, jautajums: "6. posms: Veikalā Bukam nopirka jaunu zilu kaklasiksnu un gardu kaulu. Ko nopirka Bukam?", simbols: "🦴", varianti: ["Kaklasiksnu un kaulu", "Grāmatu un zīmuli", "Sulu un ābolu"], pareiza: "Kaklasiksnu un kaulu" },
                    { limenis: 2, jautajums: "7. posms: Parkā Buks satika savu draugu — raibo kucēnu Reksi. Kā sauca Buka draugu?", simbols: "🐕‍🦺", varianti: ["Reksis", "Muris", "Pūka"], pareiza: "Reksis" },
                    { limenis: 2, jautajums: "8. posms: Abi sunīši skraidīja pa zaļo zāli, līdz kļuva noguruši. Kur skraidīja Buks un Reksis?", simbols: "🌿", varianti: ["Pa zaļo zāli", "Pa istabu", "Pa jumtu"], pareiza: "Pa zaļo zāli" },
                    { limenis: 3, jautajums: "9. posms: Atceļā Buks ieraudzīja dziļu peļķi un apgāja tai apkārt, lai nesamērcētu ķepas. Kāpēc Buks apgāja peļķi?", simbols: "💧", varianti: ["Lai nesamērcētu ķepas", "Jo baidījās no ūdens", "Jo meklēja bumbu", "Jo steidzās gulēt"], pareiza: "Lai nesamērcētu ķepas" },
                    { limenis: 3, jautajums: "10. posms: Mājās Buks pacietīgi pagaidīja, kamēr viņam noslauka slapjās ķepas, un tikai tad gāja istabā. Ko darīja pirms ieiešanas istabā?", simbols: "🐾", varianti: ["Noslaucīja ķepas", "Paēda vakariņas", "Spēlējās ar bumbu", "Aizmiga pie durvīm"], pareiza: "Noslaucīja ķepas" },
                    { limenis: 3, jautajums: "11. posms: Vakarā Buks apgūlās savā mīkstajā grozā un apsedzās ar segu. Kur gulēja Buks?", simbols: "🛏️", varianti: ["Savā mīkstajā grozā", "Uz galda", "Dārzā zem koka", "Virtuvē pie plīts"], pareiza: "Savā mīkstajā grozā" },
                    { limenis: 3, jautajums: "12. posms: Buks aizvēra acis un sapņoja par rītdienas pastaigu mežā. Par ko sapņoja Buks?", simbols: "🌲", varianti: ["Par pastaigu mežā", "Par peldi jūrā", "Par kaķi", "Par lietussargu"], pareiza: "Par pastaigu mežā" }
                ]
            }
        ]
    },
    matematika: {
        nosaukums: "Matemātika",
        temas: [
            {
                id: "skaitisana",
                nosaukums: "Skaitīšana un skaitļi",
                ikona: "🔢",
                apraksts: "Daudzuma noteikšana un salīdzināšana",
                uzdevumi: [
                    { limenis: 1, jautajums: "Cik ābolu ir attēlā?", simbols: "🍎 🍎", varianti: ["1", "2"], pareiza: "2" },
                    { limenis: 2, jautajums: "Cik zvaigžņu ir attēlā?", simbols: "⭐ ⭐ ⭐ ⭐", varianti: ["3", "4", "5"], pareiza: "4" },
                    { limenis: 3, jautajums: "Kurš skaitlis ir lielāks par 7?", simbols: "🔢", varianti: ["5", "6", "9", "3"], pareiza: "9" }
                ]
            }
        ]
    },
    logika: {
        nosaukums: "Loģika un pētniecība",
        temas: [
            {
                id: "liekais",
                nosaukums: "Kas ir lieks?",
                ikona: "🧩",
                apraksts: "Atrodi priekšmetu, kas neiederas grupā",
                uzdevumi: [
                    { limenis: 1, jautajums: "Kas ir lieks?", simbols: "🍌 🍎 🚗", varianti: ["🍌", "🍎", "🚗"], pareiza: "🚗" },
                    { limenis: 2, jautajums: "Kurš nav dzīvnieks?", simbols: "🐕 🐈 🌳 🐇", varianti: ["🐕", "🐈", "🌳", "🐇"], pareiza: "🌳" },
                    { limenis: 3, jautajums: "Turpini rindu: 🔴 🔵 🔴 🔵 ...", simbols: "🔄", varianti: ["🔴", "🔵", "🟢", "🟡"], pareiza: "🔴" }
                ]
            }
        ]
    },
    ikdiena: {
        nosaukums: "Ikdienas prasmes",
        temas: [
            {
                id: "drosiba",
                nosaukums: "Veselība un drošība",
                ikona: "🚦",
                apraksts: "Ikdienas situācijas un noteikumi",
                uzdevumi: [
                    { limenis: 1, jautajums: "Ko darām pirms ēšanas?", simbols: "🍽️", varianti: ["🧼 Mazgājam rokas", "🛌 Ejam gulēt"], pareiza: "🧼 Mazgājam rokas" },
                    { limenis: 2, jautajums: "Kāda gaisma luksoforā nozīmē STĀVĒT?", simbols: "🚦", varianti: ["🟢 Zaļa", "🔴 Sarkana", "🟡 Dzeltena"], pareiza: "🔴 Sarkana" },
                    { limenis: 3, jautajums: "Kur jāvēršas, ja ļoti sāp zobs?", simbols: "🦷", varianti: ["Pie zobārsta", "Pie friziera", "Veikalā"], pareiza: "Pie zobārsta" }
                ]
            }
        ]
    }
};

