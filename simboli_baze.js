const BAZES_VARDI = [
    // 1. deklinācija (-s) — katram vārdam savs individuāls simbols!
    { t: "s", w: [
        ["ābols","🍎"], ["banāns","🍌"], ["apelsīns","🍊"], ["citrons","🍋"], ["burkāns","🥕"],
        ["tomāts","🍅"], ["siers","🧀"], ["piens","🥛"], ["saldējums","🍨"], ["lineāls","📏"],
        ["dators","💻"], ["telefons","📱"], ["zvans","🔔"], ["uzdevums","🧩"], ["burts","🔤"],
        ["vārds","💬"], ["teikums","📝"], ["zīmējums","🎨"], ["logs","🪟"], ["krēsls","🪑"],
        ["dīvāns","🛋️"], ["galds","🪵"], ["grozs","🧺"], ["krekls","👕"], ["cimds","🧤"],
        ["pulkstens","🕰️"], ["spoguls","🪞"], ["suns","🐕"], ["buks","🐕"], ["zirgs","🐎"],
        ["vilks","🐺"], ["putns","🐦"], ["koks","🌳"], ["mežs","🌲"], ["zieds","🌼"],
        ["sniegs","❄️"], ["vējš","🌬️"], ["lietus","🌧️"], ["autobuss","🚌"], ["vilciens","🚂"],
        ["velosipēds","🚲"], ["kuģis","🚢"], ["ceļš","🛣️"], ["veikals","🏪"], ["luksofors","🚦"],
        ["draugs","🤝"], ["zēns","👦"], ["tēvs","👨"], ["brālis","👦"], ["ārsts","🩺"], ["deguns","👃"]
    ]},
    // 4. deklinācija (-a)
    { t: "a", w: [
        ["skola","🏫"], ["soma","🎒"], ["grāmata","📚"], ["burtnīca","📓"], ["pildspalva","🖊️"],
        ["dzēšgumija","🧽"], ["ota","🖌️"], ["krāsa","🎨"], ["lapa","📄"], ["skolotāja","👩‍🏫"],
        ["planšete","📱"], ["māja","🏠"], ["gulta","🛏️"], ["lampa","💡"], ["atslēga","🔑"],
        ["rotaļlieta","🧸"], ["bumba","⚽"], ["kaste","📦"], ["jaka","🧥"], ["kleita","👗"],
        ["mamma","👩"], ["meitene","👧"], ["māsa","👧"], ["vecmāmiņa","👵"], ["ome","👵"],
        ["maize","🍞"], ["ola","🥚"], ["sula","🧃"], ["tēja","🍵"], ["zupa","🍲"],
        ["putra","🥣"], ["bļoda","🥣"], ["karote","🥄"], ["dakšiņa","🍴"], ["krūze","☕"],
        ["kūka","🍰"], ["konfekte","🍬"], ["šokolāde","🍫"], ["oga","🍓"], ["lapsa","🦊"],
        ["cūka","🐖"], ["aita","🐑"], ["vista","🐓"], ["galva","🗣️"], ["roka","✋"],
        ["kāja","🦶"], ["saule","☀️"], ["jūra","🌊"], ["zāle","🌿"], ["iela","🛣️"],
        ["slimnīca","🏥"], ["nauda","💶"], ["mašīna","🚗"], ["lidmašīna","✈️"], ["laiva","🚣"]
    ]},
    // 5. deklinācija (-e)
    { t: "e", w: [
        ["puķe","🌸"], ["egle","🌲"], ["priede","🌲"], ["sēne","🍄"], ["upe","🌊"],
        ["zvaigzne","⭐"], ["zemene","🍓"], ["zeķe","🧦"], ["cepure","🧢"], ["šalle","🧣"],
        ["ķemme","🪮"], ["glāze","🥛"], ["bite","🐝"], ["varde","🐸"], ["pūce","🦉"], ["vāvere","🐿️"], ["mute","👄"]
    ]},
    // 2. deklinācija (-is) un īpašie vārdi
    { t: "x", w: [
        ["kaķis","🐈"], ["kaķa","🐈"], ["kaķim","🐈"], ["kaķi","🐈"], ["kaķī","🐈"], ["kaķus","🐈"],
        ["lācis","🐻"], ["lāča","🐻"], ["lācim","🐻"], ["lāci","🐻"],
        ["zaķis","🐇"], ["zaķa","🐇"], ["zaķim","🐇"], ["zaķi","🐇"],
        ["ezis","🦔"], ["eža","🦔"], ["ezim","🦔"], ["ezi","🦔"],
        ["zīmulis","✏️"], ["zīmuļa","✏️"], ["zīmulim","✏️"], ["zīmuli","✏️"], ["zīmuļi","✏️"], ["zīmuļus","✏️"],
        ["dvielis","🧻"], ["dvieļa","🧻"], ["dvieli","🧻"], ["šķīvis","🍽️"], ["šķīvja","🍽️"], ["šķīvi","🍽️"],
        ["nazis","🔪"], ["naža","🔪"], ["nazi","🔪"], ["kartupelis","🥔"], ["kartupeļa","🥔"], ["kartupeli","🥔"], ["kartupeļi","🥔"],
        ["gurķis","🥒"], ["gurķa","🥒"], ["gurķi","🥒"], ["bumbieris","🍐"], ["bumbiera","🍐"], ["bumbieri","🍐"],
        ["ritenis","🚲"], ["riteņa","🚲"], ["riteni","🚲"], ["mākonis","☁️"], ["mākoņa","☁️"], ["mākoni","☁️"],
        ["acs","👀"], ["acij","👀"], ["aci","👀"], ["acis","👀"], ["acīm","👀"],
        ["auss","👂"], ["ausij","👂"], ["ausi","👂"], ["ausis","👂"], ["ausīm","👂"],
        ["sirds","❤️"], ["sirdij","❤️"], ["sirdi","❤️"], ["govs","🐄"], ["govi","🐄"], ["govis","🐄"],
        ["zivs","🐟"], ["zivi","🐟"], ["zivis","🐟"], ["durvis","🚪"], ["durvīm","🚪"],
        ["bikses","👖"], ["biksēm","👖"], ["šķēres","✂️"], ["šķērēm","✂️"], ["ziepes","🧼"], ["ziepēm","🧼"],
        ["ūdens","💧"], ["ūdeni","💧"], ["ūdenī","💧"], ["mēness","🌙"], ["mēnesi","🌙"]
    ]},
    // DARBĪBAS VĀRDI
    { t: "x", w: [
        ["skriet","🏃"], ["skrien","🏃"], ["skrienu","🏃"], ["skrēja","🏃"], ["skries","🏃"],
        ["iet","🚶"], ["eju","🚶"], ["gāja","🚶"], ["ies","🚶"], ["staigāt","🚶"], ["staigā","🚶"], ["nākt","🚶"], ["nāk","🚶"],
        ["ēst","🍽️"], ["ēd","🍽️"], ["ēdu","🍽️"], ["ēda","🍽️"], ["ēdīs","🍽️"], ["paēst","🍽️"],
        ["dzert","🥤"], ["dzer","🥤"], ["dzeru","🥤"], ["dzēra","🥤"], ["dzers","🥤"],
        ["lasīt","📖"], ["lasa","📖"], ["lasu","📖"], ["lasīja","📖"], ["lasīs","📖"], ["izlasīt","📖"],
        ["rakstīt","✍️"], ["raksta","✍️"], ["rakstu","✍️"], ["rakstīja","✍️"], ["uzrakstīt","✍️"], ["mācīties","🎓"], ["mācās","🎓"],
        ["zīmēt","🎨"], ["zīmē","🎨"], ["zīmēju","🎨"], ["krāsot","🎨"], ["krāso","🎨"],
        ["griezt","✂️"], ["griež","✂️"], ["līmēt","🧴"], ["līmē","🧴"],
        ["gulēt","🛌"], ["guļ","🛌"], ["guļu","🛌"], ["gulēja","🛌"], ["aizmigt","🛌"], ["pamosties","⏰"], ["mostas","⏰"],
        ["sēdēt","🪑"], ["sēž","🪑"], ["stāvēt","🧍"], ["stāv","🧍"],
        ["mazgāt","🧼"], ["mazgā","🧼"], ["tīrīt","🧹"], ["tīra","🧹"], ["kārtot","🧹"], ["kārto","🧹"],
        ["spēlēt","⚽"], ["spēlē","⚽"], ["spēlējas","⚽"], ["mest","⚽"], ["met","⚽"], ["ķert","⚽"], ["ķer","⚽"],
        ["peldēt","🏊"], ["peld","🏊"], ["peldēja","🏊"], ["braukt","🚴"], ["brauc","🚴"], ["brauca","🚴"],
        ["runāt","🗣️"], ["runā","🗣️"], ["teikt","🗣️"], ["saka","🗣️"], ["dziedāt","🎵"], ["dzied","🎵"],
        ["klausīties","👂"], ["klausās","👂"], ["dzirdēt","👂"], ["dzird","👂"], ["skatīties","👀"], ["skatās","👀"], ["redzēt","👀"], ["redz","👀"],
        ["palīdzēt","🤗"], ["palīdz","🤗"], ["mīlēt","❤️"], ["mīl","❤️"], ["dot","🎁"], ["dod","🎁"], ["ņemt","🤲"], ["ņem","🤲"],
        ["pirkt","🛒"], ["pērk","🛒"], ["nopirka","🛒"], ["maksāt","💶"], ["maksā","💶"], ["meklēt","🔍"], ["meklē","🔍"], ["atrast","🔍"], ["atrod","🔍"]
    ]}
];

const VARDU_UN_SIMBOLU_SARAKSTS = [];
BAZES_VARDI.forEach(group => {
    group.w.forEach(([word, sym]) => {
        let forms = [word];
        if (group.t === "s") {
            const st = word.slice(0, -1);
            forms = [word, st+"a", st+"am", st+"u", st+"ā", st+"i", st+"iem", st+"us", st+"os"];
        } else if (group.t === "a") {
            const st = word.slice(0, -1);
            forms = [word, st+"as", st+"ai", st+"u", st+"ā", st+"ām", st+"ās"];
        } else if (group.t === "e") {
            const st = word.slice(0, -1);
            forms = [word, st+"es", st+"ei", st+"i", st+"ē", st+"ēm", st+"ēs"];
        }
        VARDU_UN_SIMBOLU_SARAKSTS.push({ s: sym, v: [...new Set(forms)] });
    });
});
