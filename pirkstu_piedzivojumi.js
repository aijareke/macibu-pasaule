if (typeof KRATUVE !== 'undefined') {
    KRATUVE.pirksti = {
        nosaukums: "Pirkstu un roku piedzīvojumi",
        temas: [
            {
                id: "pirkstu_celi",
                nosaukums: "Pirkstu ceļi",
                ikona: "〰️",
                apraksts: "Velc pirkstu pa taku no vienas puses uz otru (30 varianti)",
                tips: "finger_path",
                uzdevumi: [
                    { limenis: 1, virsraksts: "Velc no kreisās uz labo!", varonis: "🚗", merkis: "🏁", platums: 72, punkti: [[110,270],[420,270],[840,270],[1150,270]] },
                    { limenis: 1, virsraksts: "Velc no labās uz kreiso!", varonis: "🚲", merkis: "🏠", platums: 72, punkti: [[1150,270],[840,270],[420,270],[110,270]] },
                    { limenis: 1, virsraksts: "Uzbrauc kalnā!", varonis: "🚂", merkis: "⛰️", platums: 72, punkti: [[110,430],[420,430],[840,120],[1150,120]] },
                    { limenis: 1, virsraksts: "Nobrauc lejā no kalna!", varonis: "🛷", merkis: "⛄", platums: 72, punkti: [[110,120],[420,120],[840,430],[1150,430]] },
                    { limenis: 1, virsraksts: "Maigs vilnis uz labo pusi", varonis: "⛵", merkis: "🏝️", platums: 68, punkti: [[110,270],[370,130],[630,270],[890,410],[1150,270]] },
                    { limenis: 1, virsraksts: "Maigs vilnis uz kreiso pusi", varonis: "🐬", merkis: "🌊", platums: 68, punkti: [[1150,270],[890,410],[630,270],[370,130],[110,270]] },
                    { limenis: 1, virsraksts: "Liels loks pāri tiltam", varonis: "🚌", merkis: "🏫", platums: 68, punkti: [[110,410],[360,150],[630,105],[900,150],[1150,410]] },
                    { limenis: 1, virsraksts: "Liels smaids uz kreiso pusi", varonis: "🐝", merkis: "🌻", platums: 68, punkti: [[1150,130],[900,390],[630,435],[360,390],[110,130]] },
                    { limenis: 1, virsraksts: "Pakāpiens uz augšu", varonis: "🐇", merkis: "🥕", platums: 68, punkti: [[110,410],[630,410],[630,130],[1150,130]] },
                    { limenis: 1, virsraksts: "Pakāpiens uz leju", varonis: "🐈", merkis: "🐟", platums: 68, punkti: [[1150,130],[630,130],[630,410],[110,410]] },
                    { limenis: 2, virsraksts: "Jūras viļņi uz labo pusi", varonis: "🚤", merkis: "⚓", platums: 56, punkti: [[100,270],[275,120],[450,270],[630,420],[810,270],[985,120],[1160,270]] },
                    { limenis: 2, virsraksts: "Jūras viļņi uz kreiso pusi", varonis: "🐟", merkis: "🪸", platums: 56, punkti: [[1160,270],[985,120],[810,270],[630,420],[450,270],[275,120],[100,270]] },
                    { limenis: 2, virsraksts: "Kalnu virsotnes", varonis: "🦅", merkis: "🌲", platums: 56, punkti: [[100,430],[365,110],[630,430],[895,110],[1160,430]] },
                    { limenis: 2, virsraksts: "Kalnu ielejas", varonis: "🦊", merkis: "🍄", platums: 56, punkti: [[1160,110],[895,430],[630,110],[365,430],[100,110]] },
                    { limenis: 2, virsraksts: "Kāpnes uz augšu", varonis: "🐿️", merkis: "🌰", platums: 56, punkti: [[100,440],[380,440],[380,320],[660,320],[660,200],[940,200],[1160,100]] },
                    { limenis: 2, virsraksts: "Kāpnes uz leju", varonis: "🦔", merkis: "🍎", platums: 56, punkti: [[1160,100],[880,100],[880,220],[600,220],[600,340],[320,340],[100,440]] },
                    { limenis: 2, virsraksts: "Līkumotā taka", varonis: "🐕", merkis: "🦴", platums: 56, punkti: [[100,120],[480,120],[480,420],[780,420],[780,120],[1160,120]] },
                    { limenis: 2, virsraksts: "U-veida līkumi uz kreiso pusi", varonis: "🐢", merkis: "🥬", platums: 56, punkti: [[1160,420],[780,420],[780,120],[480,120],[480,420],[100,420]] },
                    { limenis: 2, virsraksts: "Tauriņa lidojums", varonis: "🦋", merkis: "🌸", platums: 56, punkti: [[100,410],[290,120],[500,310],[720,110],[940,320],[1160,120]] },
                    { limenis: 2, virsraksts: "Bitītes ceļš uz stropu", varonis: "🐝", merkis: "🍯", platums: 56, punkti: [[1160,400],[950,120],[740,330],[520,110],[310,330],[100,120]] },
                    { limenis: 3, virsraksts: "Asais zigzags uz labo pusi", varonis: "⚡", merkis: "⭐", platums: 44, punkti: [[90,440],[270,100],[450,440],[630,100],[810,440],[990,100],[1170,440]] },
                    { limenis: 3, virsraksts: "Asais zigzags uz kreiso pusi", varonis: "🚀", merkis: "🌙", platums: 44, punkti: [[1170,100],[990,440],[810,100],[630,440],[450,100],[270,440],[90,100]] },
                    { limenis: 3, virsraksts: "Pils torņi", varonis: "👑", merkis: "🏰", platums: 44, punkti: [[90,430],[280,430],[280,110],[510,110],[510,430],[750,430],[750,110],[980,110],[980,430],[1170,430]] },
                    { limenis: 3, virsraksts: "Pils mūris uz kreiso pusi", varonis: "🐉", merkis: "💎", platums: 44, punkti: [[1170,110],[980,110],[980,430],[750,430],[750,110],[510,110],[510,430],[280,430],[280,110],[90,110]] },
                    { limenis: 3, virsraksts: "Ātrā trase", varonis: "🏎️", merkis: "🏆", platums: 44, punkti: [[90,110],[600,110],[300,270],[960,270],[630,440],[1170,440]] },
                    { limenis: 3, virsraksts: "Atpakaļceļš pa līkumiem", varonis: "🛸", merkis: "🪐", platums: 44, punkti: [[1170,440],[630,440],[960,270],[300,270],[600,110],[90,110]] },
                    { limenis: 3, virsraksts: "Augstie viļņi", varonis: "🏄", merkis: "🏖️", platums: 44, punkti: [[90,270],[225,90],[360,450],[495,90],[630,450],[765,90],[900,450],[1035,90],[1170,270]] },
                    { limenis: 3, virsraksts: "Augstie viļņi uz kreiso pusi", varonis: "🐳", merkis: "🌊", platums: 44, punkti: [[1170,270],[1035,450],[900,90],[765,450],[630,90],[495,450],[360,90],[225,450],[90,270]] },
                    { limenis: 3, virsraksts: "Klinšu taka", varonis: "🐐", merkis: "🏔️", platums: 44, punkti: [[90,450],[320,210],[470,350],[680,100],[840,330],[1020,120],[1170,410]] },
                    { limenis: 3, virsraksts: "Meža taciņa uz kreiso pusi", varonis: "🦌", merkis: "🌳", platums: 44, punkti: [[1170,410],[1000,120],[820,340],[630,100],[440,340],[260,120],[90,440]] }
                ]
            },
            {
                id: "diagonales_krusti",
                nosaukums: "Diagonāles un krustošanās",
                ikona: "↗️",
                apraksts: "Diagonālas līnijas un ceļi pāri ekrāna viduslīnijai (30 varianti)",
                tips: "finger_path",
                uzdevumi: [
                    { limenis: 1, virsraksts: "Diagonāle no augšas uz leju", varonis: "✈️", merkis: "🏝️", platums: 72, punkti: [[120,100],[460,210],[800,320],[1140,440]] },
                    { limenis: 1, virsraksts: "Diagonāle no apakšas uz augšu", varonis: "🚀", merkis: "⭐", platums: 72, punkti: [[120,440],[460,320],[800,210],[1140,100]] },
                    { limenis: 1, virsraksts: "Diagonāle no labās augšas uz kreiso apakšu", varonis: "🪂", merkis: "🏕️", platums: 72, punkti: [[1140,100],[800,210],[460,320],[120,440]] },
                    { limenis: 1, virsraksts: "Diagonāle no labās apakšas uz kreiso augšu", varonis: "🎈", merkis: "☁️", platums: 72, punkti: [[1140,440],[800,320],[460,210],[120,100]] },
                    { limenis: 1, virsraksts: "Lielais V uz leju", varonis: "🦅", merkis: "🪺", platums: 68, punkti: [[120,105],[375,270],[630,435],[885,270],[1140,105]] },
                    { limenis: 1, virsraksts: "Lielais jumts uz augšu", varonis: "🐝", merkis: "🌸", platums: 68, punkti: [[120,435],[375,270],[630,105],[885,270],[1140,435]] },
                    { limenis: 1, virsraksts: "Krusteniskais Z ceļš", varonis: "🚗", merkis: "🏁", platums: 68, punkti: [[140,110],[1120,110],[630,270],[140,430],[1120,430]] },
                    { limenis: 1, virsraksts: "Krusteniskais S-līkums", varonis: "🐍", merkis: "🍎", platums: 68, punkti: [[1120,110],[140,110],[630,270],[1120,430],[140,430]] },
                    { limenis: 1, virsraksts: "Pāri viduslīnijai uz leju", varonis: "🐕", merkis: "🦴", platums: 68, punkti: [[150,105],[630,270],[1110,435]] },
                    { limenis: 1, virsraksts: "Pāri viduslīnijai uz augšu", varonis: "🐈", merkis: "🐟", platums: 68, punkti: [[1110,435],[630,270],[150,105]] },
                    { limenis: 2, virsraksts: "Krusteniskais X ceļš", varonis: "🦊", merkis: "🌲", platums: 56, punkti: [[150,105],[630,270],[1110,435],[1110,105],[630,270],[150,435]] },
                    { limenis: 2, virsraksts: "Smilšu pulkstenis", varonis: "⏳", merkis: "⭐", platums: 56, punkti: [[160,105],[1100,105],[630,270],[160,435],[1100,435]] },
                    { limenis: 2, virsraksts: "Tauriņa spārni", varonis: "🦋", merkis: "🌺", platums: 56, punkti: [[180,105],[180,435],[630,270],[1080,105],[1080,435]] },
                    { limenis: 2, virsraksts: "Viļņotā diagonāle uz augšu", varonis: "🚀", merkis: "🌙", platums: 56, punkti: [[110,440],[330,270],[570,360],[830,160],[1150,100]] },
                    { limenis: 2, virsraksts: "Viļņotā diagonāle uz leju", varonis: "🛸", merkis: "🌍", platums: 56, punkti: [[110,100],[360,250],[600,170],[870,370],[1150,440]] },
                    { limenis: 2, virsraksts: "Lielais N ceļš", varonis: "🚂", merkis: "🚉", platums: 56, punkti: [[200,440],[200,100],[630,270],[1060,440],[1060,100]] },
                    { limenis: 2, virsraksts: "Apgrieztais N uz kreiso pusi", varonis: "🚢", merkis: "⚓", platums: 56, punkti: [[1060,100],[1060,440],[630,270],[200,100],[200,440]] },
                    { limenis: 2, virsraksts: "Krusteniskā cilpa", varonis: "🐝", merkis: "🍯", platums: 56, punkti: [[140,420],[630,110],[1120,420],[630,420],[140,110]] },
                    { limenis: 2, virsraksts: "Diagonāles pakāpieni", varonis: "🐇", merkis: "🥕", platums: 56, punkti: [[120,440],[380,440],[380,325],[630,325],[630,210],[880,210],[880,100],[1140,100]] },
                    { limenis: 2, virsraksts: "Diagonāles pakāpieni uz leju", varonis: "🐿️", merkis: "🌰", platums: 56, punkti: [[1140,100],[880,100],[880,210],[630,210],[630,325],[380,325],[380,440],[120,440]] },
                    { limenis: 3, virsraksts: "Dubultais krusts", varonis: "⚡", merkis: "🏆", platums: 44, punkti: [[140,100],[460,440],[780,100],[1120,440],[1120,100],[780,440],[460,100],[140,440]] },
                    { limenis: 3, virsraksts: "Zvaigznes stari", varonis: "✨", merkis: "🌟", platums: 44, punkti: [[630,85],[860,450],[180,220],[1080,220],[400,450],[630,85]] },
                    { limenis: 3, virsraksts: "Krusteniskais dimants", varonis: "💎", merkis: "👑", platums: 44, punkti: [[630,85],[1120,270],[630,455],[140,270],[630,85],[630,455]] },
                    { limenis: 3, virsraksts: "Šķērso viduslīniju 4 reizes", varonis: "🏎️", merkis: "🏁", platums: 44, punkti: [[140,95],[1120,185],[140,275],[1120,365],[140,450]] },
                    { limenis: 3, virsraksts: "Šķērso viduslīniju uz kreiso pusi", varonis: "🛸", merkis: "🪐", platums: 44, punkti: [[1120,95],[140,185],[1120,275],[140,365],[1120,450]] },
                    { limenis: 3, virsraksts: "Diagonālais zigzags uz augšu", varonis: "🦅", merkis: "🏔️", platums: 44, punkti: [[110,450],[340,310],[250,240],[560,170],[470,110],[880,160],[1150,90]] },
                    { limenis: 3, virsraksts: "Diagonālais zigzags uz leju", varonis: "🎿", merkis: "⛄", platums: 44, punkti: [[1150,90],[880,160],[970,230],[630,290],[720,360],[340,410],[110,450]] },
                    { limenis: 3, virsraksts: "Krusteniskā bulta", varonis: "🏹", merkis: "🎯", platums: 44, punkti: [[130,270],[1120,270],[860,100],[1120,270],[860,440]] },
                    { limenis: 3, virsraksts: "Lielais W pāri ekrānam", varonis: "🐉", merkis: "🏰", platums: 44, punkti: [[120,100],[375,440],[630,210],[885,440],[1140,100]] },
                    { limenis: 3, virsraksts: "Lielais M pāri ekrānam", varonis: "🦁", merkis: "👑", platums: 44, punkti: [[120,440],[375,100],[630,330],[885,100],[1140,440]] }
                ]
            },
            {
                id: "astonnieki_spirales",
                nosaukums: "Astoņnieki un spirāles",
                ikona: "♾️",
                apraksts: "Guļošie astoņnieki, apļi un spirāles uz abām pusēm (30 varianti)",
                tips: "finger_path",
                uzdevumi: [
                    // 1. LĪMENIS (10 varianti)
                    { limenis: 1, virsraksts: "Liels aplis pa labi", varonis: "☀️", merkis: "⭐", platums: 72, forma: "circle", dir: 1, r: 175 },
                    { limenis: 1, virsraksts: "Liels aplis pa kreisi", varonis: "🌙", merkis: "✨", platums: 72, forma: "circle", dir: -1, r: 175 },
                    { limenis: 1, virsraksts: "Guļošais astoņnieks (∞) uz labo pusi", varonis: "🦋", merkis: "🌸", platums: 70, forma: "inf", dir: 1, rx: 430, ry: 165 },
                    { limenis: 1, virsraksts: "Guļošais astoņnieks (∞) uz kreiso pusi", varonis: "🐝", merkis: "🍯", platums: 70, forma: "inf", dir: -1, rx: 430, ry: 165 },
                    { limenis: 1, virsraksts: "Plats ovāls uz labo pusi", varonis: "🏎️", merkis: "🏁", platums: 72, forma: "oval", dir: 1, rx: 430, ry: 160 },
                    { limenis: 1, virsraksts: "Plats ovāls uz kreiso pusi", varonis: "🚂", merkis: "🚉", platums: 72, forma: "oval", dir: -1, rx: 430, ry: 160 },
                    { limenis: 1, virsraksts: "Stāvošs astoņnieks (8) uz augšu", varonis: "🚀", merkis: "🪐", platums: 68, forma: "eight", dir: 1, rx: 220, ry: 185 },
                    { limenis: 1, virsraksts: "Stāvošs astoņnieks (8) uz leju", varonis: "🎈", merkis: "☁️", platums: 68, forma: "eight", dir: -1, rx: 220, ry: 185 },
                    { limenis: 1, virsraksts: "Liels pusaplis pāri ekrānam", varonis: "🌈", merkis: "🍀", platums: 72, punkti: [[130,380],[220,180],[420,95],[630,75],[840,95],[1040,180],[1130,380]] },
                    { limenis: 1, virsraksts: "Liela bļoda uz kreiso pusi", varonis: "⛵", merkis: "🏝️", platums: 72, punkti: [[1130,150],[1040,350],[840,435],[630,455],[420,435],[220,350],[130,150]] },
                    // 2. LĪMENIS (10 varianti)
                    { limenis: 2, virsraksts: "Gliemežvāks uz āru", varonis: "🐌", merkis: "🌿", platums: 56, forma: "spiral", out: true, dir: 1, turns: 2.2 },
                    { limenis: 2, virsraksts: "Gliemežvāks uz centru", varonis: "🐢", merkis: "🍓", platums: 56, forma: "spiral", out: false, dir: 1, turns: 2.2 },
                    { limenis: 2, virsraksts: "Spirāle pa kreisi uz āru", varonis: "🌀", merkis: "🌊", platums: 56, forma: "spiral", out: true, dir: -1, turns: 2.2 },
                    { limenis: 2, virsraksts: "Spirāle pa kreisi uz centru", varonis: "🐠", merkis: "🪸", platums: 56, forma: "spiral", out: false, dir: -1, turns: 2.2 },
                    { limenis: 2, virsraksts: "Guļošais astoņnieks (vidējs)", varonis: "✈️", merkis: "🌍", platums: 56, forma: "inf", dir: 1, rx: 450, ry: 175 },
                    { limenis: 2, virsraksts: "Guļošais astoņnieks pretēji", varonis: "🛸", merkis: "⭐", platums: 56, forma: "inf", dir: -1, rx: 450, ry: 175 },
                    { limenis: 2, virsraksts: "Divas cilpas pa labi", varonis: "🐇", merkis: "🥕", platums: 56, punkti: [[120,330],[360,110],[520,270],[360,360],[270,220],[560,110],[820,110],[960,270],[800,360],[710,220],[1140,140]] },
                    { limenis: 2, virsraksts: "Divas cilpas pa kreisi", varonis: "🐿️", merkis: "🌰", platums: 56, punkti: [[1140,330],[900,110],[740,270],[900,360],[990,220],[700,110],[440,110],[300,270],[460,360],[550,220],[120,140]] },
                    { limenis: 2, virsraksts: "Sirds cilpa", varonis: "💖", merkis: "👑", platums: 56, punkti: [[630,430],[220,240],[260,100],[480,100],[630,210],[780,100],[1000,100],[1040,240],[630,430]] },
                    { limenis: 2, virsraksts: "Āboliņa lapa", varonis: "🍀", merkis: "🐞", platums: 56, forma: "clover", r: 175 },
                    // 3. LĪMENIS (10 varianti)
                    { limenis: 3, virsraksts: "Lielā spirāle uz āru", varonis: "🐍", merkis: "🍎", platums: 44, forma: "spiral", out: true, dir: 1, turns: 3.1 },
                    { limenis: 3, virsraksts: "Lielā spirāle uz centru", varonis: "🦊", merkis: "🍇", platums: 44, forma: "spiral", out: false, dir: 1, turns: 3.1 },
                    { limenis: 3, virsraksts: "Pretējā spirāle uz āru", varonis: "🐉", merkis: "💎", platums: 44, forma: "spiral", out: true, dir: -1, turns: 3.1 },
                    { limenis: 3, virsraksts: "Pretējā spirāle uz centru", varonis: "🦅", merkis: "🏔️", platums: 44, forma: "spiral", out: false, dir: -1, turns: 3.1 },
                    { limenis: 3, virsraksts: "Šaurais astoņnieks (∞)", varonis: "⚡", merkis: "🏆", platums: 44, forma: "inf", dir: 1, rx: 465, ry: 185 },
                    { limenis: 3, virsraksts: "Šaurais astoņnieks pretēji", varonis: "🚀", merkis: "🌟", platums: 44, forma: "inf", dir: -1, rx: 465, ry: 185 },
                    { limenis: 3, virsraksts: "Trīs cilpas pāri ekrānam", varonis: "🐝", merkis: "🌻", platums: 44, punkti: [[100,340],[280,110],[400,260],[280,340],[210,210],[560,110],[680,260],[560,340],[490,210],[860,110],[980,260],[860,340],[790,210],[1160,130]] },
                    { limenis: 3, virsraksts: "Trīs cilpas uz kreiso pusi", varonis: "🦋", merkis: "🌸", platums: 44, punkti: [[1160,340],[980,110],[860,260],[980,340],[1050,210],[700,110],[580,260],[700,340],[770,210],[400,110],[280,260],[400,340],[470,210],[100,130]] },
                    { limenis: 3, virsraksts: "Kvadrāta spirāle", varonis: "🤖", merkis: "🔋", platums: 44, punkti: [[630,270],[630,200],[740,200],[740,340],[500,340],[500,140],[880,140],[880,410],[340,410],[340,85],[1080,85]] },
                    { limenis: 3, virsraksts: "Kvadrāta spirāle uz centru", varonis: "🚗", merkis: "🏠", platums: 44, punkti: [[1080,85],[340,85],[340,410],[880,410],[880,140],[500,140],[500,340],[740,340],[740,200],[630,200],[630,270]] }
                ]
            },

            {
                id: "abas_rokas",
                nosaukums: "Abas rokas darbībā",
                ikona: "🙌",
                apraksts: "Velc ar abiem rādītājpirkstiem vienlaicīgi pa abām takām! (30 varianti)",
                tips: "finger_dual",
                uzdevumi: [
                    // 1. LĪMENIS (10 varianti - paralēlas kustības abām rokām reizē)
                    { limenis: 1, virsraksts: "Abas rokas vienlaicīgi uz augšu!", varonis: "🚀", merkis: "⭐", platums: 72, kreisa: [[340,455],[340,270],[340,90]], laba: [[920,455],[920,270],[920,90]] },
                    { limenis: 1, virsraksts: "Abas rokas vienlaicīgi uz leju!", varonis: "🪂", merkis: "🏝️", platums: 72, kreisa: [[340,90],[340,270],[340,455]], laba: [[920,90],[920,270],[920,455]] },
                    { limenis: 1, virsraksts: "Abas rokas no centra uz āru!", varonis: "🦋", merkis: "🌸", platums: 72, kreisa: [[530,270],[320,270],[110,270]], laba: [[730,270],[940,270],[1150,270]] },
                    { limenis: 1, virsraksts: "Abas rokas no malām uz centru!", varonis: "🐕", merkis: "🦴", platums: 72, kreisa: [[110,270],[320,270],[530,270]], laba: [[1150,270],[940,270],[730,270]] },
                    { limenis: 1, virsraksts: "Paralēli pa labi!", varonis: "🚗", merkis: "🏁", platums: 72, kreisa: [[110,270],[330,270],[550,270]], laba: [[710,270],[930,270],[1150,270]] },
                    { limenis: 1, virsraksts: "Paralēli pa kreisi!", varonis: "🚲", merkis: "🏠", platums: 72, kreisa: [[550,270],[330,270],[110,270]], laba: [[1150,270],[930,270],[710,270]] },
                    { limenis: 1, virsraksts: "Diagonāli uz augšu un uz āru!", varonis: "🦅", merkis: "☁️", platums: 70, kreisa: [[510,445],[315,270],[120,95]], laba: [[750,445],[945,270],[1140,95]] },
                    { limenis: 1, virsraksts: "Diagonāli uz centru un uz leju!", varonis: "🛷", merkis: "⛄", platums: 70, kreisa: [[120,95],[315,270],[510,445]], laba: [[1140,95],[945,270],[750,445]] },
                    { limenis: 1, virsraksts: "Spoguļloki uz āru", varonis: "🐝", merkis: "🌻", platums: 70, kreisa: [[470,445],[220,350],[220,190],[470,95]], laba: [[790,445],[1040,350],[1040,190],[790,95]] },
                    { limenis: 1, virsraksts: "Spoguļloki uz centru", varonis: "🐬", merkis: "🌊", platums: 70, kreisa: [[190,445],[460,350],[460,190],[190,95]], laba: [[1070,445],[800,350],[800,190],[1070,95]] },
                                                            // 2. LĪMENIS (10 varianti - spoguļsimetriski viļņi, zigzagi, apļi)
                    { limenis: 2, varonis: "⛵", merkis: "🏝️", platums: 56, kreisa: [[340,455],[210,365],[470,270],[210,175],[340,90]], laba: [[920,455],[1050,365],[790,270],[1050,175],[920,90]] },
                    { limenis: 2, varonis: "🐟", merkis: "🪸", platums: 56, kreisa: [[340,90],[470,175],[210,270],[470,365],[340,455]], laba: [[920,90],[790,175],[1050,270],[790,365],[920,455]] },
                    { limenis: 2, varonis: "⚡", merkis: "⭐", platums: 56, kreisa: [[480,455],[180,335],[480,215],[180,95]], laba: [[780,455],[1080,335],[780,215],[1080,95]] },
                    { limenis: 2, varonis: "🦊", merkis: "🌲", platums: 56, kreisa: [[180,95],[480,215],[180,335],[480,455]], laba: [[1080,95],[780,215],[1080,335],[780,455]] },
                    { limenis: 2, varonis: "☀️", merkis: "✨", platums: 56, kreisa: [[340,115],[175,270],[340,425],[505,270],[340,115]], laba: [[920,115],[1085,270],[920,425],[755,270],[920,115]] },
                    { limenis: 2, varonis: "🌙", merkis: "🌟", platums: 56, kreisa: [[340,115],[505,270],[340,425],[175,270],[340,115]], laba: [[920,115],[755,270],[920,425],[1085,270],[920,115]] },
                    { limenis: 2, varonis: "🐿️", merkis: "🌰", platums: 56, kreisa: [[510,450],[340,450],[340,270],[150,270],[150,95]], laba: [[750,450],[920,450],[920,270],[1110,270],[1110,95]] },
                    { limenis: 2, varonis: "🦔", merkis: "🍎", platums: 56, kreisa: [[150,95],[150,270],[340,270],[340,450],[510,450]], laba: [[1110,95],[1110,270],[920,270],[920,450],[750,450]] },
                    { limenis: 2, varonis: "💖", merkis: "👑", platums: 56, kreisa: [[530,440],[180,260],[220,105],[430,105],[530,210]], laba: [[730,440],[1080,260],[1040,105],[830,105],[730,210]] },
                    { limenis: 2, varonis: "🚀", merkis: "🎯", platums: 56, kreisa: [[340,455],[340,270],[340,90]], laba: [[920,90],[920,270],[920,455]] },
                    // 3. LĪMENIS (10 varianti - dažādas kustības katrai rokai vienlaicīgi!)
                    { limenis: 3, varonis: "⚡", merkis: "🏆", platums: 46, kreisa: [[340,455],[340,270],[340,90]], laba: [[920,455],[1070,365],[770,270],[1070,175],[920,90]] },
                    { limenis: 3, varonis: "🏎️", merkis: "🏁", platums: 46, kreisa: [[340,455],[190,365],[490,270],[190,175],[340,90]], laba: [[920,455],[920,270],[920,90]] },
                    { limenis: 3, varonis: "🛸", merkis: "🪐", platums: 46, kreisa: [[340,115],[180,270],[340,425],[500,270],[340,115]], laba: [[920,455],[920,270],[920,90]] },
                    { limenis: 3, varonis: "🚁", merkis: "🏝️", platums: 46, kreisa: [[340,455],[340,270],[340,90]], laba: [[920,115],[1080,270],[920,425],[760,270],[920,115]] },
                    { limenis: 3, varonis: "🐉", merkis: "💎", platums: 46, kreisa: [[480,455],[180,335],[480,215],[180,95]], laba: [[780,455],[1060,340],[1060,200],[780,95]] },
                    { limenis: 3, varonis: "🦁", merkis: "👑", platums: 46, kreisa: [[480,455],[200,340],[200,200],[480,95]], laba: [[780,455],[1080,335],[780,215],[1080,95]] },
                    { limenis: 3, varonis: "🦋", merkis: "🌺", platums: 46, kreisa: [[340,455],[200,335],[480,215],[340,90]], laba: [[920,90],[1060,215],[780,335],[920,455]] },
                    { limenis: 3, varonis: "🐝", merkis: "🍯", platums: 46, kreisa: [[340,270],[210,165],[340,95],[470,165],[340,270],[210,375],[340,445],[470,375],[340,270]], laba: [[920,270],[1050,165],[920,95],[790,165],[920,270],[1050,375],[920,445],[790,375],[920,270]] },
                    { limenis: 3, varonis: "🤖", merkis: "🔋", platums: 46, kreisa: [[200,130],[480,130],[480,410],[200,410],[200,130]], laba: [[920,120],[1080,410],[760,410],[920,120]] },
                                        { limenis: 3, varonis: "🚂", merkis: "🚉", platums: 46, kreisa: [[340,120],[500,410],[180,410],[340,120]], laba: [[780,130],[1060,130],[1060,410],[780,410],[780,130]] }
                ]
            },
            {
                id: "palidzi_kukainitim",
                nosaukums: "Palīdzi kukainītim!",
                ikona: "🐞",
                apraksts: "Vadi varoni pa līkumoto taku garām šķēršļiem līdz mājām! (30 varianti)",
                tips: "finger_guide",
                uzdevumi: [
                    { limenis: 1, varonis: "🐞", merkis: "🌸", platums: 72, skersli: [[420,140,"🪨"],[840,400,"🌲"]], punkti: [[110,270],[420,410],[840,130],[1150,270]] },
                    { limenis: 1, varonis: "🐝", merkis: "🍯", platums: 72, skersli: [[420,400,"🌵"],[840,140,"🪨"]], punkti: [[110,270],[420,130],[840,410],[1150,270]] },
                    { limenis: 1, varonis: "🚗", merkis: "🏠", platums: 72, skersli: [[630,270,"🚧"]], punkti: [[110,420],[320,120],[940,120],[1150,420]] },
                    { limenis: 1, varonis: "🐕", merkis: "🦴", platums: 72, skersli: [[630,270,"🌊"]], punkti: [[110,120],[320,420],[940,420],[1150,120]] },
                    { limenis: 1, varonis: "🐇", merkis: "🥕", platums: 70, skersli: [[370,130,"🌲"],[890,410,"🪨"]], punkti: [[110,430],[370,430],[890,110],[1150,110]] },
                    { limenis: 1, varonis: "🐈", merkis: "🐟", platums: 70, skersli: [[370,410,"🌵"],[890,130,"🚧"]], punkti: [[1150,430],[890,430],[370,110],[110,110]] },
                    { limenis: 1, varonis: "🦋", merkis: "☀️", platums: 70, skersli: [[630,130,"🌧️"]], punkti: [[110,130],[380,420],[630,420],[880,420],[1150,130]] },
                    { limenis: 1, varonis: "⛵", merkis: "🏝️", platums: 70, skersli: [[630,410,"🦈"]], punkti: [[1150,410],[880,120],[630,120],[380,120],[110,410]] },
                    { limenis: 1, varonis: "🚂", merkis: "🚉", platums: 70, skersli: [[460,270,"🪨"],[800,270,"🌲"]], punkti: [[110,270],[280,105],[630,105],[630,435],[980,435],[1150,270]] },
                    { limenis: 1, varonis: "🦔", merkis: "🍎", platums: 70, skersli: [[460,270,"🍄"],[800,270,"🌿"]], punkti: [[1150,270],[980,105],[630,105],[630,435],[280,435],[110,270]] },
                    { limenis: 2, varonis: "🐞", merkis: "🍄", platums: 56, skersli: [[310,270,"🪨"],[630,130,"🌲"],[950,410,"🪨"]], punkti: [[100,120],[310,430],[630,430],[950,110],[1160,110]] },
                    { limenis: 2, varonis: "🐝", merkis: "🌻", platums: 56, skersli: [[310,130,"🌵"],[630,410,"🪨"],[950,130,"🌲"]], punkti: [[100,420],[310,420],[630,110],[950,420],[1160,420]] },
                    { limenis: 2, varonis: "🚀", merkis: "🌙", platums: 56, skersli: [[380,160,"🪐"],[630,380,"☄️"],[880,160,"🛸"]], punkti: [[100,430],[380,430],[630,110],[880,430],[1160,110]] },
                    { limenis: 2, varonis: "🐠", merkis: "🐚", platums: 56, skersli: [[380,380,"🦈"],[630,160,"🐙"],[880,380,"🪼"]], punkti: [[1160,110],[880,110],[630,430],[380,110],[100,430]] },
                    { limenis: 2, varonis: "🐿️", merkis: "🌰", platums: 56, skersli: [[290,270,"🌲"],[630,270,"🪨"],[970,270,"🌲"]], punkti: [[100,270],[290,100],[460,270],[630,440],[800,270],[970,100],[1160,270]] },
                    { limenis: 2, varonis: "🦊", merkis: "🍇", platums: 56, skersli: [[290,270,"🍄"],[630,270,"🌿"],[970,270,"🪨"]], punkti: [[1160,270],[970,440],[800,270],[630,100],[460,270],[290,440],[100,270]] },
                    { limenis: 2, varonis: "🚗", merkis: "🏁", platums: 56, skersli: [[280,190,"🚧"],[630,350,"🚧"],[980,190,"🚧"]], punkti: [[100,100],[100,440],[450,440],[450,100],[810,100],[810,440],[1160,440]] },
                    { limenis: 2, varonis: "🚌", merkis: "🏫", platums: 56, skersli: [[980,350,"🚧"],[630,190,"🚧"],[280,350,"🚧"]], punkti: [[1160,440],[1160,100],[810,100],[810,440],[450,440],[450,100],[100,100]] },
                    { limenis: 2, varonis: "🦉", merkis: "🌲", platums: 56, skersli: [[460,150,"☁️"],[630,270,"🌙"],[800,390,"☁️"]], punkti: [[100,440],[260,110],[630,110],[630,430],[1000,430],[1160,100]] },
                    { limenis: 2, varonis: "🐧", merkis: "❄️", platums: 56, skersli: [[460,390,"🧊"],[630,270,"🌊"],[800,150,"🧊"]], punkti: [[1160,440],[1000,110],[630,110],[630,430],[260,430],[100,100]] },
                    { limenis: 3, varonis: "🐞", merkis: "🌺", platums: 44, skersli: [[240,180,"🌲"],[440,360,"🪨"],[630,180,"🌲"],[820,360,"🪨"],[1020,180,"🌲"]], punkti: [[90,430],[240,430],[440,110],[630,430],[820,110],[1020,430],[1170,430]] },
                    { limenis: 3, varonis: "🐝", merkis: "🍯", platums: 44, skersli: [[1020,360,"🌵"],[820,180,"🪨"],[630,360,"🌵"],[440,180,"🪨"],[240,360,"🌵"]], punkti: [[1170,110],[1020,110],[820,430],[630,110],[440,430],[240,110],[90,110]] },
                    { limenis: 3, varonis: "🐭", merkis: "🧀", platums: 44, skersli: [[320,270,"🧱"],[630,180,"🧱"],[630,360,"🧱"],[940,270,"🧱"]], punkti: [[90,100],[480,100],[480,440],[180,440],[180,270],[780,270],[780,100],[1170,100]] },
                    { limenis: 3, varonis: "🐈", merkis: "🥛", platums: 44, skersli: [[320,270,"🧱"],[630,180,"🧱"],[630,360,"🧱"],[940,270,"🧱"]], punkti: [[1170,440],[780,440],[780,100],[1080,100],[1080,270],[480,270],[480,440],[90,440]] },
                    { limenis: 3, varonis: "🛸", merkis: "⭐", platums: 44, skersli: [[260,140,"☄️"],[450,400,"🪐"],[630,140,"☄️"],[810,400,"🪐"],[1000,140,"☄️"]], punkti: [[90,140],[260,410],[450,130],[630,410],[810,130],[1000,410],[1170,140]] },
                    { limenis: 3, varonis: "🐒", merkis: "🍌", platums: 44, skersli: [[350,150,"🌴"],[350,390,"🪨"],[630,270,"🐊"],[910,150,"🌴"],[910,390,"🪨"]], punkti: [[90,270],[350,270],[510,100],[750,100],[910,270],[1170,270]] },
                    { limenis: 3, varonis: "🦜", merkis: "🥭", platums: 44, skersli: [[350,150,"🌴"],[350,390,"🪨"],[630,270,"🐍"],[910,150,"🌴"],[910,390,"🪨"]], punkti: [[1170,270],[910,270],[750,440],[510,440],[350,270],[90,270]] },
                    { limenis: 3, varonis: "🚂", merkis: "🏔️", platums: 44, skersli: [[290,340,"🌲"],[520,160,"🪨"],[740,340,"🌲"],[970,160,"🪨"]], punkti: [[90,440],[290,110],[520,440],[740,110],[970,440],[1170,110]] },
                    { limenis: 3, varonis: "🐋", merkis: "🏝️", platums: 44, skersli: [[290,160,"🦈"],[520,340,"🐙"],[740,160,"🦈"],[970,340,"🐙"]], punkti: [[1170,110],[970,440],[740,110],[520,440],[290,110],[90,440]] },
                                        { limenis: 3, varonis: "🏎️", merkis: "🏆", platums: 44, skersli: [[270,270,"🚧"],[630,170,"🚧"],[630,370,"🚧"],[990,270,"🚧"]], punkti: [[90,95],[450,95],[450,270],[810,270],[810,95],[1170,95],[1170,445],[810,445],[450,445],[90,445]] }
                ]
            },
            {
                id: "punktu_kerajs",
                nosaukums: "Punktu ķērājs",
                ikona: "✨",
                apraksts: "Pieskaries mirdzošajiem punktiem pareizā secībā 1 → 2 → 3! (30 varianti)",
                tips: "finger_catch",
                uzdevumi: [
                    { limenis: 1, ikona: "⭐", punkti: [[180,140],[1080,140],[180,400],[1080,400]] },
                    { limenis: 1, ikona: "🌟", punkti: [[1080,140],[180,140],[1080,400],[180,400]] },
                    { limenis: 1, ikona: "🎈", punkti: [[200,130],[1060,130],[1060,410],[200,410]] },
                    { limenis: 1, ikona: "🫧", punkti: [[1060,130],[200,130],[200,410],[1060,410]] },
                    { limenis: 1, ikona: "⚡", punkti: [[180,130],[1080,410],[1080,130],[180,410]] },
                    { limenis: 1, ikona: "💎", punkti: [[630,100],[1080,270],[630,440],[180,270]] },
                    { limenis: 1, ikona: "🚀", punkti: [[220,420],[1040,320],[220,220],[1040,120]] },
                    { limenis: 1, ikona: "🦋", punkti: [[200,130],[200,410],[1060,130],[1060,410]] },
                    { limenis: 1, ikona: "☀️", punkti: [[630,270],[180,120],[1080,120],[630,440]] },
                    { limenis: 1, ikona: "🌸", punkti: [[360,130],[900,130],[900,410],[360,410]] },
                    { limenis: 2, ikona: "⭐", punkti: [[160,120],[1100,120],[630,270],[160,420],[1100,420],[630,110]] },
                    { limenis: 2, ikona: "⚡", punkti: [[150,420],[340,120],[530,420],[730,120],[920,420],[1110,120]] },
                    { limenis: 2, ikona: "💎", punkti: [[630,95],[1040,180],[1040,360],[630,445],[220,360],[220,180]] },
                    { limenis: 2, ikona: "🔮", punkti: [[630,95],[220,180],[220,360],[630,445],[1040,360],[1040,180]] },
                    { limenis: 2, ikona: "🎯", punkti: [[170,120],[1090,120],[170,270],[1090,270],[170,420],[1090,420]] },
                    { limenis: 2, ikona: "🌊", punkti: [[140,270],[330,120],[530,270],[730,420],[930,270],[1120,120]] },
                    { limenis: 2, ikona: "🪜", punkti: [[160,430],[350,430],[540,310],[730,310],[920,160],[1100,160]] },
                    { limenis: 2, ikona: "🛷", punkti: [[1100,430],[920,430],[730,310],[540,310],[350,160],[160,160]] },
                    { limenis: 2, ikona: "♾️", punkti: [[630,270],[250,130],[250,410],[630,270],[1010,130],[1010,410]] },
                    { limenis: 2, ikona: "✨", punkti: [[200,110],[1060,430],[630,110],[200,430],[1060,110],[630,430]] },
                    { limenis: 3, ikona: "🌟", punkti: [[150,110],[1110,110],[150,220],[1110,220],[150,330],[1110,330],[150,440],[1110,440]] },
                    { limenis: 3, ikona: "⚡", punkti: [[150,110],[1110,440],[1110,110],[150,440],[630,100],[630,445],[150,270],[1110,270]] },
                    { limenis: 3, ikona: "🎡", punkti: [[630,90],[960,140],[1110,270],[960,400],[630,450],[300,400],[150,270],[300,140]] },
                    { limenis: 3, ikona: "🌀", punkti: [[630,90],[300,140],[150,270],[300,400],[630,450],[960,400],[1110,270],[960,140]] },
                    { limenis: 3, ikona: "🐚", punkti: [[630,270],[760,270],[760,160],[470,160],[470,390],[940,390],[940,100],[220,100]] },
                    { limenis: 3, ikona: "🦋", punkti: [[160,110],[440,270],[160,430],[630,140],[1100,110],[820,270],[1100,430],[630,410]] },
                    { limenis: 3, ikona: "🕸️", punkti: [[150,440],[420,110],[630,440],[840,110],[1110,440],[900,270],[360,270],[150,110]] },
                    { limenis: 3, ikona: "🚀", punkti: [[1110,110],[150,440],[1110,270],[150,110],[1110,440],[150,270],[630,100],[630,445]] },
                    { limenis: 3, ikona: "💖", punkti: [[630,445],[220,270],[250,110],[470,110],[630,210],[790,110],[1010,110],[1040,270]] },
                    { limenis: 3, ikona: "🏆", punkti: [[150,105],[630,445],[1110,105],[150,270],[1110,270],[150,445],[630,105],[1110,445]] }
                ]
            }
        ]


    };
}

window.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('mainMenu');
    if (menu && !document.getElementById('cardPirksti')) {
        const card = menu.firstElementChild.cloneNode(true);
        card.id = 'cardPirksti';
        card.style.borderColor = '#0EA5E9';
        card.style.backgroundColor = '#F0F9FF';
        const divs = card.querySelectorAll('div');
        if (divs[0]) divs[0].innerText = '🖐️';
        if (divs[1]) {
            divs[1].innerHTML = '<div style="font-size:1.55rem; font-weight:800; margin-bottom:4px;">Pirkstu un roku piedzīvojumi</div><div style="font-size:1rem; font-weight:400; color:#475569;">Pirkstu ceļi, diagonāles, astoņnieki un abas rokas darbībā</div>';
        }
        card.onclick = () => openSubject('pirksti');
        const commCard = menu.querySelector('a[href="runa_ar_mani.html"]');
        if (commCard) menu.insertBefore(card, commCard);
        else menu.appendChild(card);
    }

    function buildShapePoints(task) {
        if (task.punkti) return task.punkti;
        const pts = [];
        const cx = 630, cy = 270;
        if (task.forma === 'circle' || task.forma === 'oval') {
            const rx = task.rx || task.r || 175;
            const ry = task.ry || task.r || 175;
            const steps = 48;
            for (let i = 0; i <= steps; i++) {
                const a = -Math.PI / 2 + (task.dir || 1) * (i / steps) * Math.PI * 2;
                pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
            }
        } else if (task.forma === 'inf') {
            const rx = task.rx || 430, ry = task.ry || 165;
            const steps = 64;
            for (let i = 0; i <= steps; i++) {
                const t = (task.dir || 1) * (i / steps) * Math.PI * 2;
                const d = 1 + Math.sin(t) * Math.sin(t);
                pts.push([cx + (rx * Math.cos(t)) / d, cy + (ry * 1.45 * Math.sin(t) * Math.cos(t)) / d]);
            }
        } else if (task.forma === 'eight') {
            const rx = task.rx || 220, ry = task.ry || 185;
            const steps = 64;
            for (let i = 0; i <= steps; i++) {
                const t = (task.dir || 1) * (i / steps) * Math.PI * 2;
                const d = 1 + Math.sin(t) * Math.sin(t);
                pts.push([cx + (rx * 1.45 * Math.sin(t) * Math.cos(t)) / d, cy + (ry * Math.cos(t)) / d]);
            }
        } else if (task.forma === 'spiral') {
            const turns = task.turns || 2.2;
            const maxR = 195, minR = 26;
            const steps = Math.round(turns * 28);
            for (let i = 0; i <= steps; i++) {
                const p = task.out ? (i / steps) : (1 - i / steps);
                const r = minR + p * (maxR - minR);
                const a = (task.dir || 1) * (i / steps) * turns * Math.PI * 2;
                pts.push([cx + Math.cos(a) * r * 1.9, cy + Math.sin(a) * r]);
            }
        } else if (task.forma === 'clover') {
            const rBase = task.r || 175;
            const steps = 64;
            for (let i = 0; i <= steps; i++) {
                const t = (i / steps) * Math.PI * 2;
                const r = rBase * (0.45 + 0.55 * Math.abs(Math.cos(2 * t)));
                pts.push([cx + Math.cos(t) * r * 1.6, cy + Math.sin(t) * r]);
            }
        }
        return pts;
    }

    function densify(rawPts, stepLen) {
        const res = [rawPts[0]];
        for (let i = 1; i < rawPts.length; i++) {
            const [x1, y1] = rawPts[i - 1];
            const [x2, y2] = rawPts[i];
            const dist = Math.hypot(x2 - x1, y2 - y1);
            const n = Math.max(1, Math.round(dist / stepLen));
            for (let k = 1; k <= n; k++) {
                res.push([x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n]);
            }
        }
        return res;
    }

    const prevLoad = window.loadTask;
    window.loadTask = function() {
        const fingerTypes = ['finger_path', 'finger_dual', 'finger_guide', 'finger_catch'];
        if (!currentTopic || !fingerTypes.includes(currentTopic.tips)) {
            if (prevLoad) prevLoad();
            return;
        }

        const feedback = document.getElementById('feedbackMsg');
        const optionsRow = document.getElementById('optionsRow');
        const traceWrap = document.getElementById('traceWrapper');
        const symEl = document.getElementById('taskSymbol');
        const qEl = document.getElementById('taskQuestion');
        const taskCard = document.getElementById('taskArea');

        if (taskCard) taskCard.style.maxWidth = '1560px';
        feedback.innerText = '';
        optionsRow.innerHTML = '';
        optionsRow.style.maxWidth = '1480px';
        traceWrap.style.display = 'none';
        symEl.style.display = 'none';
        qEl.style.fontSize = '2.3rem';
        qEl.style.marginBottom = '12px';

        const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
        const task = filtered[currentTaskIndex % filtered.length];
                let shortTitle = "Velc ➔";
        if (currentTopic.tips === 'finger_catch') {
            shortTitle = "Noķer: 1 → 2 → 3";
        } else if (currentTopic.tips === 'finger_dual') {
            const lStart = task.kreisa[0], lEnd = task.kreisa[task.kreisa.length - 1];
            const rStart = task.laba[0], rEnd = task.laba[task.laba.length - 1];
            const dirArrow = (a, b) => Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) ? (b[1] < a[1] ? '⬆' : '⬇') : (b[0] > a[0] ? '➔' : '⬅');
            shortTitle = `Abas rokas ${dirArrow(lStart, lEnd)} ${dirArrow(rStart, rEnd)}`;
        } else if (task.forma) {
            shortTitle = (task.dir === -1) ? "Velc ↺" : "Velc ↻";
        } else if (task.punkti) {
            const p0 = task.punkti[0], p1 = task.punkti[task.punkti.length - 1];
            const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
            let arrow = "➔";
            if (Math.abs(dx) > 120 && Math.abs(dy) > 120) {
                arrow = dx > 0 ? (dy > 0 ? "↘" : "↗") : (dy > 0 ? "↙" : "↖");
            } else if (Math.abs(dy) > Math.abs(dx)) {
                arrow = dy > 0 ? "⬇" : "⬆";
            } else {
                arrow = dx >= 0 ? "➔" : "⬅";
            }
            shortTitle = (currentTopic.tips === 'finger_guide') ? `Aizved ${arrow}` : `Velc ${arrow}`;
        }
        qEl.innerText = `${currentTopic.ikona} ${shortTitle}`;
        currentQuestionText = shortTitle;


        const wrap = document.createElement('div');
        wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:12px; width:100%; max-width:1440px; margin:0 auto;';

        const canvas = document.createElement('canvas');
        canvas.width = 1260;
        canvas.height = 540;
        canvas.style.cssText = 'background:#FFFFFF; border:3px solid #94A3B8; border-radius:24px; touch-action:none; cursor:pointer; width:100%; max-width:1420px; height:auto; display:block;';
        const ctx = canvas.getContext('2d');

        function toCanvasPos(clientX, clientY) {
            const r = canvas.getBoundingClientRect();
            return { x: (clientX - r.left) * (canvas.width / r.width), y: (clientY - r.top) * (canvas.height / r.height) };
        }
                                const leftFacingList = "🚗🏎🚌🚂🚲🐕🐈🐇🦊🦔🐿🐐🦌🐉🦁🐭🐟🐠🐬🐳🐢🐌🐍🐧🦜🦈🐊";
        const rightFacingList = "🚤🏄";

        function drawHeroEmoji(emoji, x, y, dx, fontPx) {
            const clean = emoji.replace(/\uFE0F/g, '');
            let flip = false;
            if (leftFacingList.includes(clean) && dx > 0.1) flip = true;
            if (rightFacingList.includes(clean) && dx < -0.1) flip = true;
            ctx.save();
            ctx.translate(x, y + 2);
            if (flip) ctx.scale(-1, 1);
            ctx.font = `${fontPx}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(emoji, 0, 0);
            ctx.restore();
        }
    function drawPathArrows(pts) {
        const step = Math.max(6, Math.floor(pts.length / 4));
        ctx.save();
        ctx.fillStyle = '#2563EB';
        for (let i = step; i < pts.length - 3; i += step) {
            const [x1, y1] = pts[i];
            const [x2, y2] = pts[Math.min(pts.length - 1, i + 2)];
            const ang = Math.atan2(y2 - y1, x2 - x1);
            ctx.save();
            ctx.translate(x1, y1);
            ctx.rotate(ang);
            ctx.beginPath();
            ctx.moveTo(15, 0);
            ctx.lineTo(-10, -10);
            ctx.lineTo(-5, 0);
            ctx.lineTo(-10, 10);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.restore();
    }


let completed = false;
        function finishExercise(msg) {
            if (completed) return;
            completed = true;
            feedback.style.color = '#16A34A';
            feedback.style.fontSize = '1.9rem';
            feedback.innerText = msg || '🌟 BRĪNIŠĶĪGI! Ceļš iziets!';
            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1450);
        }

        // A. VIENAS ROKAS CEĻŠ, ASTOŅNIEKI UN KUKAINĪTIS
        if (currentTopic.tips === 'finger_path' || currentTopic.tips === 'finger_guide') {
            const pts = densify(buildShapePoints(task), 18);
            const roadW = task.platums || 64;
            let progressIdx = 0;
            let active = false;

            function renderSingle() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                ctx.save();
                ctx.strokeStyle = '#E2E8F0';
                ctx.lineWidth = 3;
                ctx.setLineDash([12, 12]);
                ctx.beginPath(); ctx.moveTo(630, 20); ctx.lineTo(630, 520); ctx.stroke();
                ctx.restore();

                if (task.skersli) {
                    ctx.font = '68px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    task.skersli.forEach(([sx, sy, emo]) => ctx.fillText(emo, sx, sy));
                }

                ctx.save();
                ctx.lineCap = 'round'; ctx.lineJoin = 'round';
                ctx.strokeStyle = '#CBD5E1';
                ctx.lineWidth = roadW;
                ctx.beginPath();
                pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
                ctx.stroke();

                ctx.strokeStyle = '#94A3B8';
                ctx.lineWidth = 5;
                ctx.setLineDash([14, 14]);
                ctx.stroke();
                ctx.restore();
            drawPathArrows(pts);


                if (progressIdx > 0) {
                    ctx.save();
                    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
                    ctx.strokeStyle = '#22C55E';
                    ctx.lineWidth = roadW * 0.72;
                    ctx.beginPath();
                    for (let i = 0; i <= progressIdx; i++) {
                        const [x, y] = pts[i];
                        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                    ctx.restore();
                }

                const [gx, gy] = pts[pts.length - 1];
                ctx.fillStyle = '#FEF08A';
                ctx.beginPath(); ctx.arc(gx, gy, 44, 0, Math.PI * 2); ctx.fill();
                ctx.lineWidth = 4; ctx.strokeStyle = '#EAB308'; ctx.stroke();
                ctx.font = '56px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText(task.merkis, gx, gy + 2);

                           const [vx, vy] = pts[progressIdx];
           const [nx] = pts[Math.min(pts.length - 1, progressIdx + 3)];
           ctx.fillStyle = '#DBEAFE';
           ctx.beginPath(); ctx.arc(vx, vy, 46, 0, Math.PI * 2); ctx.fill();
           ctx.lineWidth = 5; ctx.strokeStyle = '#2563EB'; ctx.stroke();
           drawHeroEmoji(task.varonis, vx, vy, nx - vx, 56);

            }
            renderSingle();

            function handleSingleMove(clientX, clientY) {
                if (completed) return;
                const p = toCanvasPos(clientX, clientY);
                const lookAhead = Math.min(pts.length - 1, progressIdx + 12);
                for (let i = progressIdx; i <= lookAhead; i++) {
                    if (Math.hypot(p.x - pts[i][0], p.y - pts[i][1]) <= roadW * 0.95) {
                        progressIdx = i;
                        renderSingle();
                        if (progressIdx >= pts.length - 2) {
                            progressIdx = pts.length - 1;
                            renderSingle();
                            finishExercise(`🌟 MALACIS! ${task.varonis} nokļuva pie ${task.merkis}!`);
                        }
                        break;
                    }
                }
            }

            canvas.addEventListener('pointerdown', (e) => { active = true; handleSingleMove(e.clientX, e.clientY); });
            canvas.addEventListener('pointermove', (e) => { if (active) handleSingleMove(e.clientX, e.clientY); });
            window.addEventListener('pointerup', () => { active = false; });

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex; gap:16px; flex-wrap:wrap; justify-content:center;';
            btnRow.innerHTML = `<button class="btn-ui" style="background:#FEF3C7; border-color:#F59E0B; padding:10px 22px;" id="retryFingerBtn">🔄 Atkārtot ceļu</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:10px 24px;" id="nextFingerBtn">➡ Nākamais ceļš</button>`;
            wrap.appendChild(canvas);
            wrap.appendChild(btnRow);
            optionsRow.appendChild(wrap);
            document.getElementById('retryFingerBtn').onclick = () => { progressIdx = 0; completed = false; feedback.innerText = ''; renderSingle(); };
            document.getElementById('nextFingerBtn').onclick = () => { currentTaskIndex++; loadTask(); };
            return;
        }
        // B. ABAS ROKAS DARBĪBĀ (MULTITOUCH + Peles atbalsts)
        if (currentTopic.tips === 'finger_dual') {
            const leftPts = densify(task.kreisa, 18);
            const rightPts = densify(task.laba, 18);
            const roadW = task.platums || 64;
            let leftIdx = 0, rightIdx = 0;
            let oneHandMode = false;

            function renderDual() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                ctx.save();
                ctx.strokeStyle = '#94A3B8';
                ctx.lineWidth = 4;
                ctx.setLineDash([14, 14]);
                ctx.beginPath(); ctx.moveTo(630, 16); ctx.lineTo(630, 524); ctx.stroke();
                ctx.restore();

                ctx.fillStyle = '#64748B';
                ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('👈 KREISĀ ROKA', 315, 34);
                ctx.fillText('LABĀ ROKA 👉', 945, 34);

                function drawTrack(pts, idx, activeCol) {
                    ctx.save();
                    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
                    ctx.strokeStyle = '#CBD5E1';
                    ctx.lineWidth = roadW;
                    ctx.beginPath();
                    pts.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
                    ctx.stroke();

                    if (idx > 0) {
                        ctx.strokeStyle = activeCol;
                        ctx.lineWidth = roadW * 0.72;
                        ctx.beginPath();
                        for (let i = 0; i <= idx; i++) {
                            const [x, y] = pts[i];
                            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                        }
                        ctx.stroke();
                    }
                    ctx.restore();

                    const [gx, gy] = pts[pts.length - 1];
                    ctx.fillStyle = '#FEF08A';
                    ctx.beginPath(); ctx.arc(gx, gy, 40, 0, Math.PI * 2); ctx.fill();
                    ctx.lineWidth = 4; ctx.strokeStyle = '#EAB308'; ctx.stroke();
                    ctx.font = '50px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    ctx.fillText(task.merkis, gx, gy + 2);

                                   const [vx, vy] = pts[idx];
               const [nx] = pts[Math.min(pts.length - 1, idx + 3)];
               ctx.fillStyle = '#FFFFFF';
               ctx.beginPath(); ctx.arc(vx, vy, 42, 0, Math.PI * 2); ctx.fill();
               ctx.lineWidth = 5; ctx.strokeStyle = activeCol; ctx.stroke();
               drawHeroEmoji(task.varonis, vx, vy, nx - vx, 50);

                }

                drawTrack(leftPts, leftIdx, '#3B82F6');
                drawTrack(rightPts, rightIdx, '#22C55E');
            }
            renderDual();

            function updateTrackPoint(p) {
                if (completed) return;
                const lookL = Math.min(leftPts.length - 1, leftIdx + 12);
                for (let i = leftIdx; i <= lookL; i++) {
                    if (Math.hypot(p.x - leftPts[i][0], p.y - leftPts[i][1]) <= roadW * 1.05) { leftIdx = i; break; }
                }
                const lookR = Math.min(rightPts.length - 1, rightIdx + 12);
                for (let i = rightIdx; i <= lookR; i++) {
                    if (Math.hypot(p.x - rightPts[i][0], p.y - rightPts[i][1]) <= roadW * 1.05) { rightIdx = i; break; }
                }
                renderDual();
                if (leftIdx >= leftPts.length - 2 && rightIdx >= rightPts.length - 2) {
                    leftIdx = leftPts.length - 1; rightIdx = rightPts.length - 1;
                    renderDual();
                    finishExercise('🙌 IZCILI! Abas rokas darbojās lieliski!');
                }
            }

            canvas.addEventListener('touchstart', (e) => {
                e.preventDefault();
                Array.from(e.touches).forEach(t => updateTrackPoint(toCanvasPos(t.clientX, t.clientY)));
            }, { passive: false });

            canvas.addEventListener('touchmove', (e) => {
                e.preventDefault();
                Array.from(e.touches).forEach(t => updateTrackPoint(toCanvasPos(t.clientX, t.clientY)));
            }, { passive: false });

            let mouseDown = false;
            canvas.addEventListener('mousedown', (e) => { mouseDown = true; updateTrackPoint(toCanvasPos(e.clientX, e.clientY)); });
            canvas.addEventListener('mousemove', (e) => { if (mouseDown) updateTrackPoint(toCanvasPos(e.clientX, e.clientY)); });
            window.addEventListener('mouseup', () => { mouseDown = false; });

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex; gap:16px; flex-wrap:wrap; justify-content:center;';
            btnRow.innerHTML = `<button class="btn-ui" style="background:#E0F2FE; border-color:#0284C7; padding:10px 20px;" id="oneHandBtn">☝️ Pa vienai rokai (datoram)</button><button class="btn-ui" style="background:#FEF3C7; border-color:#F59E0B; padding:10px 22px;" id="retryDualBtn">🔄 Atkārtot</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:10px 24px;" id="nextDualBtn">➡ Nākamais</button>`;
            wrap.appendChild(canvas);
            wrap.appendChild(btnRow);
            optionsRow.appendChild(wrap);
            document.getElementById('oneHandBtn').onclick = () => {
                oneHandMode = !oneHandMode;
                document.getElementById('oneHandBtn').innerText = oneHandMode ? '🙌 Abas rokas reizē' : '☝️ Pa vienai rokai (datoram)';
            };
            document.getElementById('retryDualBtn').onclick = () => { leftIdx = 0; rightIdx = 0; completed = false; feedback.innerText = ''; renderDual(); };
            document.getElementById('nextDualBtn').onclick = () => { currentTaskIndex++; loadTask(); };
            return;
        }

        // C. PUNKTU ĶĒRĀJS (1 -> 2 -> 3...)
        if (currentTopic.tips === 'finger_catch') {
            let nextIdx = 0;
            function renderCatch() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (nextIdx > 1) {
                    ctx.save();
                    ctx.strokeStyle = '#22C55E';
                    ctx.lineWidth = 10;
                    ctx.lineCap = 'round';
                    ctx.beginPath();
                    for (let i = 0; i < nextIdx; i++) {
                        const [x, y] = task.punkti[i];
                        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                    }
                    ctx.stroke();
                    ctx.restore();
                }

                task.punkti.forEach(([x, y], i) => {
                    const isDone = i < nextIdx;
                    const isCurrent = i === nextIdx;
                    const r = isCurrent ? 54 : 44;

                    ctx.beginPath();
                    ctx.arc(x, y, r, 0, Math.PI * 2);
                    ctx.fillStyle = isDone ? '#BBF7D0' : (isCurrent ? '#FEF08A' : '#F1F5F9');
                    ctx.fill();
                    ctx.lineWidth = isCurrent ? 7 : 4;
                    ctx.strokeStyle = isDone ? '#16A34A' : (isCurrent ? '#F59E0B' : '#94A3B8');
                    ctx.stroke();

                    ctx.fillStyle = '#0F172A';
                    ctx.font = 'bold 34px "Segoe UI", Arial, sans-serif';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillText(isDone ? task.ikona : (i + 1), x, y + 2);
                });
            }
            renderCatch();

            canvas.addEventListener('pointerdown', (e) => {
                if (completed) return;
                const p = toCanvasPos(e.clientX, e.clientY);
                const [tx, ty] = task.punkti[nextIdx];
                if (Math.hypot(p.x - tx, p.y - ty) <= 68) {
                    nextIdx++;
                    renderCatch();
                    if (nextIdx === task.punkti.length) {
                        finishExercise('🌟 MALACIS! Visi punkti noķerti pareizā secībā!');
                    }
                }
            });

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex; gap:16px;';
            btnRow.innerHTML = `<button class="btn-ui" style="background:#FEF3C7; border-color:#F59E0B; padding:10px 22px;" id="retryCatchBtn">🔄 Sākt no 1</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:10px 24px;" id="nextCatchBtn">➡ Nākamais</button>`;
            wrap.appendChild(canvas);
            wrap.appendChild(btnRow);
            optionsRow.appendChild(wrap);
            document.getElementById('retryCatchBtn').onclick = () => { nextIdx = 0; completed = false; feedback.innerText = ''; renderCatch(); };
            document.getElementById('nextCatchBtn').onclick = () => { currentTaskIndex++; loadTask(); };
        }
    };
});
