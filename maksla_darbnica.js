if (typeof KRATUVE !== 'undefined') {
    KRATUVE.maksla = {
        nosaukums: "Vizuālā māksla",
        temas: [
            {
                id: "krasosanas_prieks",
                nosaukums: "Krāsošanas prieks",
                ikona: "🎨",
                apraksts: "10 dažādi krāsojami attēli ar krāsu paleti!",
                tips: "art_kraso",
                uzdevumi: [ { nosaukums: "Krāsojamā grāmata" } ]
            },
            {
                id: "kraso_pec_parauga",
                nosaukums: "Izkrāso pēc parauga",
                ikona: "🖌️",
                apraksts: "1. līm.: 2x2 • 2. līm.: 3x2 • 3. līm.: 3x3 (30 varianti)",
                tips: "art_paraugs",
                uzdevumi: [
                    // 1. LĪMENIS (10 varianti)
                    { limenis: 1, paraugs: ["#EF4444","#3B82F6","#EAB308","#22C55E"] },
                    { limenis: 1, paraugs: ["#3B82F6","#3B82F6","#EAB308","#EAB308"] },
                    { limenis: 1, paraugs: ["#EF4444","#EAB308","#EF4444","#22C55E"] },
                    { limenis: 1, paraugs: ["#A855F7","#22C55E","#22C55E","#A855F7"] },
                    { limenis: 1, paraugs: ["#EC4899","#EC4899","#3B82F6","#22C55E"] },
                    { limenis: 1, paraugs: ["#EAB308","#EF4444","#3B82F6","#EAB308"] },
                    { limenis: 1, paraugs: ["#22C55E","#3B82F6","#EF4444","#A855F7"] },
                    { limenis: 1, paraugs: ["#EF4444","#EF4444","#A855F7","#A855F7"] },
                    { limenis: 1, paraugs: ["#3B82F6","#EAB308","#22C55E","#EC4899"] },
                    { limenis: 1, paraugs: ["#A855F7","#3B82F6","#EAB308","#EF4444"] },
                    // 2. LĪMENIS (10 varianti)
                    { limenis: 2, paraugs: ["#EF4444","#3B82F6","#22C55E","#EAB308","#A855F7","#EC4899"] },
                    { limenis: 2, paraugs: ["#22C55E","#22C55E","#EF4444","#3B82F6","#EAB308","#EAB308"] },
                    { limenis: 2, paraugs: ["#A855F7","#EAB308","#3B82F6","#3B82F6","#EAB308","#A855F7"] },
                    { limenis: 2, paraugs: ["#EF4444","#EF4444","#3B82F6","#3B82F6","#22C55E","#22C55E"] },
                    { limenis: 2, paraugs: ["#EC4899","#3B82F6","#EC4899","#3B82F6","#EC4899","#3B82F6"] },
                    { limenis: 2, paraugs: ["#EAB308","#22C55E","#EAB308","#A855F7","#EF4444","#A855F7"] },
                    { limenis: 2, paraugs: ["#3B82F6","#EAB308","#EF4444","#EF4444","#EAB308","#3B82F6"] },
                    { limenis: 2, paraugs: ["#22C55E","#A855F7","#EC4899","#22C55E","#A855F7","#EC4899"] },
                    { limenis: 2, paraugs: ["#EF4444","#22C55E","#3B82F6","#EAB308","#EC4899","#A855F7"] },
                    { limenis: 2, paraugs: ["#A855F7","#A855F7","#EAB308","#EAB308","#22C55E","#22C55E"] },
                    // 3. LĪMENIS (10 varianti)
                    { limenis: 3, paraugs: ["#EF4444","#3B82F6","#EF4444","#3B82F6","#EAB308","#3B82F6","#EF4444","#3B82F6","#EF4444"] },
                    { limenis: 3, paraugs: ["#22C55E","#EAB308","#22C55E","#EAB308","#EF4444","#EAB308","#22C55E","#EAB308","#22C55E"] },
                    { limenis: 3, paraugs: ["#3B82F6","#3B82F6","#3B82F6","#EAB308","#EF4444","#EAB308","#22C55E","#22C55E","#22C55E"] },
                    { limenis: 3, paraugs: ["#EC4899","#A855F7","#EC4899","#A855F7","#EAB308","#A855F7","#EC4899","#A855F7","#EC4899"] },
                    { limenis: 3, paraugs: ["#EF4444","#EAB308","#22C55E","#EF4444","#EAB308","#22C55E","#EF4444","#EAB308","#22C55E"] },
                    { limenis: 3, paraugs: ["#3B82F6","#22C55E","#3B82F6","#22C55E","#A855F7","#22C55E","#3B82F6","#22C55E","#3B82F6"] },
                    { limenis: 3, paraugs: ["#EAB308","#EF4444","#EAB308","#EF4444","#3B82F6","#EF4444","#EAB308","#EF4444","#EAB308"] },
                    { limenis: 3, paraugs: ["#A855F7","#3B82F6","#22C55E","#EAB308","#EF4444","#EC4899","#A855F7","#3B82F6","#22C55E"] },
                    { limenis: 3, paraugs: ["#22C55E","#22C55E","#EAB308","#3B82F6","#EF4444","#3B82F6","#EAB308","#22C55E","#22C55E"] },
                    { limenis: 3, paraugs: ["#EF4444","#EC4899","#EF4444","#3B82F6","#EAB308","#3B82F6","#22C55E","#A855F7","#22C55E"] }
                ]
            },
            {
                id: "simetrijas_burvis",
                nosaukums: "Simetrijas burvis",
                ikona: "🪞",
                apraksts: "Pabeidz zīmējuma otru pusi spoguļattēlā! (30 varianti)",
                tips: "art_simetrija",
                uzdevumi: [
                    // 1. LĪMENIS (10 varianti)
                    { limenis: 1, krasa: "#EF4444", kreisa: [[1,0],[1,1],[1,1],[1,0]] },
                    { limenis: 1, krasa: "#3B82F6", kreisa: [[0,1],[1,1],[0,1],[0,1]] },
                    { limenis: 1, krasa: "#22C55E", kreisa: [[0,1],[1,1],[1,1],[0,1]] },
                    { limenis: 1, krasa: "#EAB308", kreisa: [[1,1],[0,1],[0,1],[1,1]] },
                    { limenis: 1, krasa: "#A855F7", kreisa: [[1,0],[0,1],[0,1],[1,0]] },
                    { limenis: 1, krasa: "#EC4899", kreisa: [[0,1],[1,1],[1,0],[0,1]] },
                    { limenis: 1, krasa: "#EF4444", kreisa: [[1,1],[1,0],[1,1],[1,0]] },
                    { limenis: 1, krasa: "#3B82F6", kreisa: [[0,0],[1,1],[1,1],[0,0]] },
                    { limenis: 1, krasa: "#22C55E", kreisa: [[1,0],[1,1],[0,1],[0,0]] },
                    { limenis: 1, krasa: "#F97316", kreisa: [[0,1],[0,1],[1,1],[1,0]] },
                    // 2. LĪMENIS (10 varianti)
                    { limenis: 2, krasa: "#A855F7", kreisa: [[1,0,1],[1,1,1],[0,1,1],[1,0,1]] },
                    { limenis: 2, krasa: "#EAB308", kreisa: [[0,0,1],[0,1,1],[1,1,1],[0,0,1]] },
                    { limenis: 2, krasa: "#EC4899", kreisa: [[1,1,0],[1,1,1],[0,1,1],[0,0,1]] },
                    { limenis: 2, krasa: "#3B82F6", kreisa: [[0,1,1],[1,0,1],[1,1,1],[0,1,0]] },
                    { limenis: 2, krasa: "#22C55E", kreisa: [[1,0,0],[1,1,0],[1,1,1],[0,0,1]] },
                    { limenis: 2, krasa: "#EF4444", kreisa: [[0,1,0],[1,1,1],[0,1,0],[1,0,1]] },
                    { limenis: 2, krasa: "#F97316", kreisa: [[1,1,1],[0,1,1],[0,0,1],[1,1,1]] },
                    { limenis: 2, krasa: "#A855F7", kreisa: [[0,0,1],[1,0,1],[1,1,1],[0,1,1]] },
                    { limenis: 2, krasa: "#3B82F6", kreisa: [[1,0,1],[0,1,0],[1,0,1],[0,1,1]] },
                    { limenis: 2, krasa: "#22C55E", kreisa: [[0,1,1],[0,1,1],[1,1,1],[1,0,0]] },
                    // 3. LĪMENIS (10 varianti)
                    { limenis: 3, krasa: "#EF4444", kreisa: [[0,1,1],[1,1,1],[1,1,1],[0,1,1],[0,0,1]] },
                    { limenis: 3, krasa: "#2563EB", kreisa: [[1,0,1],[0,1,1],[1,1,1],[0,1,1],[1,0,1]] },
                    { limenis: 3, krasa: "#16A34A", kreisa: [[0,0,1],[0,1,1],[1,1,1],[0,1,1],[0,0,1]] },
                    { limenis: 3, krasa: "#F97316", kreisa: [[1,1,1],[1,0,1],[1,1,1],[0,1,0],[1,1,1]] },
                    { limenis: 3, krasa: "#A855F7", kreisa: [[0,1,0],[1,1,1],[0,1,1],[1,1,1],[0,1,0]] },
                    { limenis: 3, krasa: "#EC4899", kreisa: [[1,0,0],[1,1,0],[1,1,1],[1,1,0],[1,0,0]] },
                    { limenis: 3, krasa: "#EAB308", kreisa: [[0,0,1],[0,1,0],[1,1,1],[0,1,0],[0,0,1]] },
                    { limenis: 3, krasa: "#3B82F6", kreisa: [[1,1,0],[0,1,1],[1,0,1],[0,1,1],[1,1,0]] },
                    { limenis: 3, krasa: "#22C55E", kreisa: [[0,1,1],[0,0,1],[1,1,1],[0,0,1],[0,1,1]] },
                    { limenis: 3, krasa: "#EF4444", kreisa: [[1,0,1],[1,1,0],[0,1,1],[1,1,0],[1,0,1]] }
                ]
            },
            {
                id: "kas_paslepies",
                nosaukums: "Kas paslēpies? (Savieno punktus)",
                ikona: "🔢",
                apraksts: "Savieno punktus secībā 1 → 2 → 3 un atklāj attēlu! (18 varianti)",
                tips: "art_punkti",
                uzdevumi: [
                    // 1. LĪMENIS (4-5 punkti)
                    { limenis: 1, nosaukums: "Māja", punkti: [[150,150],[250,60],[350,150],[350,260],[150,260],[150,150]] },
                    { limenis: 1, nosaukums: "Laiva", punkti: [[100,180],[400,180],[340,260],[160,260],[100,180]] },
                    { limenis: 1, nosaukums: "Trijstūris", punkti: [[250,50],[390,250],[110,250],[250,50]] },
                    { limenis: 1, nosaukums: "Dimants", punkti: [[250,40],[380,150],[250,260],[120,150],[250,40]] },
                    { limenis: 1, nosaukums: "Aploksne", punkti: [[120,80],[380,80],[380,240],[120,240],[120,80]] },
                    { limenis: 1, nosaukums: "Telts", punkti: [[250,60],[400,250],[250,250],[100,250],[250,60]] },
                    // 2. LĪMENIS (6-7 punkti)
                    { limenis: 2, nosaukums: "Eglīte", punkti: [[250,40],[150,140],[200,140],[120,240],[380,240],[300,140],[350,140],[250,40]] },
                    { limenis: 2, nosaukums: "Kronis", punkti: [[110,240],[110,100],[180,170],[250,80],[320,170],[390,100],[390,240],[110,240]] },
                    { limenis: 2, nosaukums: "Bulta", punkti: [[100,120],[280,120],[280,70],[410,150],[280,230],[280,180],[100,180],[100,120]] },
                    { limenis: 2, nosaukums: "Raķete", punkti: [[250,30],[310,110],[310,240],[190,240],[190,110],[250,30]] },
                    { limenis: 2, nosaukums: "Zīmulis", punkti: [[120,150],[190,100],[390,100],[390,200],[190,200],[120,150]] },
                    { limenis: 2, nosaukums: "Konfekte", punkti: [[110,100],[180,140],[320,140],[390,100],[390,200],[320,160],[180,160],[110,200],[110,100]] },
                    // 3. LĪMENIS (8-10 punkti)
                    { limenis: 3, nosaukums: "Zvaigzne", punkti: [[250,30],[285,125],[385,125],[305,185],[335,275],[250,220],[165,275],[195,185],[115,125],[215,125],[250,30]] },
                    { limenis: 3, nosaukums: "Zivs", punkti: [[100,150],[180,80],[300,80],[360,140],[420,90],[420,210],[360,160],[300,220],[180,220],[100,150]] },
                    { limenis: 3, nosaukums: "Taurenis", punkti: [[250,110],[140,50],[120,140],[220,160],[140,240],[250,200],[360,240],[280,160],[380,140],[360,50],[250,110]] },
                    { limenis: 3, nosaukums: "Zibens", punkti: [[270,30],[150,160],[240,160],[190,270],[350,130],[260,130],[270,30]] },
                    { limenis: 3, nosaukums: "Krusts", punkti: [[210,40],[290,40],[290,110],[370,110],[370,190],[290,190],[290,260],[210,260],[210,190],[130,190],[130,110],[210,110],[210,40]] },
                    { limenis: 3, nosaukums: "Sirds", punkti: [[250,95],[180,45],[110,105],[140,185],[250,265],[360,185],[390,105],[320,45],[250,95]] }
                ]
            },
            {
                id: "parvilkt_linijas",
                nosaukums: "Pārvilkt līnijas un rakstus",
                ikona: "〰️",
                apraksts: "1. pārvelc līniju • 2. zīmē pēc parauga • 3. savieno punktus režģī (30 varianti)",
                tips: "art_linijas",
                uzdevumi: [
                    // 1. un 2. LĪMENIM (10 dažādas līnijas un formas)
                    { nosaukums: "Taisna taka", tips: "taisna" },
                    { nosaukums: "Liels aplis", tips: "aplis" },
                    { nosaukums: "Jūras viļņi", tips: "vilni" },
                    { nosaukums: "Kalnu virsotnes", tips: "zigzags" },
                    { nosaukums: "Gliemežvāks (Spirāle)", tips: "spirale" },
                    { nosaukums: "Sirsniņa", tips: "sirds" },
                    { nosaukums: "Kvadrāts", tips: "kvadrats" },
                    { nosaukums: "Trijstūris", tips: "trijsturis" },
                    { nosaukums: "Varavīksnes loks", tips: "loks" },
                    { nosaukums: "Zvaigznīte", tips: "zvaigzne" }
                ],
                rezgi: [
                    // 3. LĪMENIM (10 dažādi 9-punktu režģa raksti ar precīziem segmentiem)
                    { nosaukums: "Burts T", savienojumi: [[0,1],[1,2],[1,4],[4,7]] },
                    { nosaukums: "Kvadrāts", savienojumi: [[0,1],[1,2],[2,5],[5,8],[8,7],[7,6],[6,3],[3,0]] },
                    { nosaukums: "Smilšu pulkstenis", savienojumi: [[0,1],[1,2],[2,4],[4,6],[6,7],[7,8],[8,4],[4,0]] },
                    { nosaukums: "Sirsniņa", savienojumi: [[0,1],[1,2],[0,3],[3,7],[7,5],[5,2]] },
                    { nosaukums: "Bulta uz augšu", savienojumi: [[3,1],[1,5],[1,4],[4,7]] },
                    { nosaukums: "Krusts", savienojumi: [[1,4],[4,7],[3,4],[4,5]] },
                    { nosaukums: "Dimants", savienojumi: [[1,3],[3,7],[7,5],[5,1]] },
                    { nosaukums: "Mājiņa", savienojumi: [[3,1],[1,5],[3,6],[6,7],[7,8],[8,5]] },
                    { nosaukums: "Burts Z", savienojumi: [[0,1],[1,2],[2,4],[4,6],[6,7],[7,8]] },
                    { nosaukums: "Tauriņš", savienojumi: [[0,3],[3,6],[0,4],[4,8],[6,4],[4,2],[2,5],[5,8]] }
                ]
            },
            {
                id: "pabeidz_zimejumu",
                nosaukums: "Pabeidz zīmējumu!",
                ikona: "✨",
                apraksts: "1. līm.: 1 detaļa • 2. līm.: 2 detaļas • 3. līm.: radošs papildinājums (30 varianti)",
                tips: "art_pabeidz",
                uzdevumi: [
                    // 1. LĪMENIS (10 vienkārši papildinājumi)
                    { limenis: 1, nosaukums: "Saulei trūkst STARI!", fons: "saule" },
                    { limenis: 1, nosaukums: "Lācītim trūkst AUSIS!", fons: "kakis" },
                    { limenis: 1, nosaukums: "Mākonim trūkst LIETUS LĀSES!", fons: "makonis" },
                    { limenis: 1, nosaukums: "Eglītei trūkst ZVAIGZNE galotnē!", fons: "egle" },
                    { limenis: 1, nosaukums: "Ābolam trūkst LAPIŅA!", fons: "abols" },
                    { limenis: 1, nosaukums: "Balonam trūkst DIEGS!", fons: "balons" },
                    { limenis: 1, nosaukums: "Krusītei trūkst OSIŅA!", fons: "kruze" },
                    { limenis: 1, nosaukums: "Smaidam trūkst ACIS un MUTE!", fons: "seja" },
                    { limenis: 1, nosaukums: "Zivij trūkst ASTE!", fons: "zivs" },
                    { limenis: 1, nosaukums: "Sēnei trūkst KĀTIŅŠ!", fons: "sene" },
                    // 2. LĪMENIS (10 vidēji papildinājumi)
                    { limenis: 2, nosaukums: "Mājai trūkst JUMTS un LOGI!", fons: "maja" },
                    { limenis: 2, nosaukums: "Mašīnai trūkst RITEŅI!", fons: "masina" },
                    { limenis: 2, nosaukums: "Puķei trūkst ZIEDLAPIŅAS un LAPAS!", fons: "puke" },
                    { limenis: 2, nosaukums: "Sniegavīram trūkst CEPURE un ROKAS!", fons: "sniegavirs" },
                    { limenis: 2, nosaukums: "Kaķītim trūkst AUSIS un ŪSAS!", fons: "kakis" },
                    { limenis: 2, nosaukums: "Taurenim trūkst OTRAS PUSES SPĀRNI!", fons: "taurenis" },
                    { limenis: 2, nosaukums: "Kuģītim trūkst BURAS un VIĻŅI!", fons: "kugis" },
                    { limenis: 2, nosaukums: "Tortītei trūkst SVECES un OGAS!", fons: "torte" },
                    { limenis: 2, nosaukums: "Kokam trūkst ZARUS un ĀBOLUS!", fons: "koks" },
                    { limenis: 2, nosaukums: "Pulkstenim trūkst RĀDĪTĀJI!", fons: "pulkstenis" },
                    // 3. LĪMENIS (10 radoši zīmējumi)
                    { limenis: 3, nosaukums: "Uzzīmē, kas aug MEŽĀ zem kokiem!", fons: "koks" },
                    { limenis: 3, nosaukums: "Uzzīmē ceļu un debesis ap MĀJU!", fons: "maja" },
                    { limenis: 3, nosaukums: "Uzzīmē jūras zvaigznes ap ZIVI!", fons: "zivs" },
                    { limenis: 3, nosaukums: "Izrotā svētku TORTI pēc savas patikas!", fons: "torte" },
                    { limenis: 3, nosaukums: "Uzzīmē draugu blakus SNIEGAVĪRAM!", fons: "sniegavirs" },
                    { limenis: 3, nosaukums: "Pārvērt šo apli par smieklīgu ROBOTAM galvu!", fons: "seja" },
                    { limenis: 3, nosaukums: "Uzzīmē varavīksni virs MĀKOŅA!", fons: "makonis" },
                    { limenis: 3, nosaukums: "Izrotā Ziemassvētku EGLĪTI ar bumbiņām!", fons: "egle" },
                    { limenis: 3, nosaukums: "Uzzīmē šoferi un ceļu MAŠĪNAI!", fons: "masina" },
                    { limenis: 3, nosaukums: "Uzzīmē taureņus un zāli ap PUĶI!", fons: "puke" }
                ]
            }
        ]
    };
}
window.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('mainMenu');
    if (menu && !document.getElementById('cardMaksla')) {
        const card = menu.firstElementChild.cloneNode(true);
        card.id = 'cardMaksla';
        card.style.borderColor = '#EC4899';
        card.style.backgroundColor = '#FDF2F8';
        const divs = card.querySelectorAll('div');
        if (divs[0]) divs[0].innerText = '🎨';
        if (divs[1]) {
            divs[1].innerHTML = '<div style="font-size:1.55rem; font-weight:800; margin-bottom:4px;">Vizuālā māksla</div><div style="font-size:1rem; font-weight:400; color:#475569;">Krāsošana, simetrija, līnijas, puzles un radošā darbnīca</div>';
        }
        card.onclick = () => openSubject('maksla');
        const commCard = menu.querySelector('a[href="runa_ar_mani.html"]');
        if (commCard) menu.insertBefore(card, commCard);
        else menu.appendChild(card);
    }

        const prevLoad = window.loadTask;
    window.loadTask = function() {
        const artTypes = ['art_kraso', 'art_paraugs', 'art_simetrija', 'art_punkti', 'art_linijas', 'art_pabeidz'];
        if (!currentTopic || !artTypes.includes(currentTopic.tips)) {
            if (prevLoad) prevLoad();
            return;
        }

        const feedback = document.getElementById('feedbackMsg');
        const optionsRow = document.getElementById('optionsRow');
        const traceWrap = document.getElementById('traceWrapper');
        const symEl = document.getElementById('taskSymbol');
        const qEl = document.getElementById('taskQuestion');

        feedback.innerText = '';
        optionsRow.innerHTML = '';
        traceWrap.style.display = 'none';
        symEl.style.display = 'none';
        qEl.style.fontSize = '2.1rem';
        qEl.style.marginBottom = '14px';

        const palette = ["#EF4444","#3B82F6","#22C55E","#EAB308","#A855F7","#EC4899","#F97316","#92400E"];

                // 1. KRĀSOŠANAS PRIEKS (Īss virsraksts + Gatavs pēc krāsošanas + nosaukums beigās)
        if (currentTopic.tips === 'art_kraso') {
            qEl.innerText = '🎨 IZKRĀSO!';
            currentQuestionText = 'Izkrāso!';
            let activeColor = palette[0];

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:14px; width:fit-content; margin:0 auto;';

            const picNames = ["🏠 Māja", "🦋 Taurenis", "🚗 Mašīna", "🌸 Puķe", "🐟 Zivs", "⛵ Kuģītis", "🌲 Eglīte", "🤖 Robots", "🎂 Torte", "🦉 Pūce"];
            const picIdx = currentTaskIndex % picNames.length;

            const palRow = document.createElement('div');
            palRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';
            palette.forEach((col, idx) => {
                const cBtn = document.createElement('button');
                cBtn.style.cssText = `width:54px; height:54px; border-radius:50%; background:${col}; border:${idx===0 ? '5px solid #0F172A' : '3px solid #94A3B8'}; cursor:pointer;`;
                cBtn.onclick = () => {
                    activeColor = col;
                    palRow.querySelectorAll('button').forEach(b => b.style.border = '3px solid #94A3B8');
                    cBtn.style.border = '5px solid #0F172A';
                };
                palRow.appendChild(cBtn);
            });

            const svgs = [
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><polygon points="160,15 50,95 270,95" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="75" y="95" width="170" height="110" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="140" y="135" width="40" height="70" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="92" y="120" width="34" height="34" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="194" y="120" width="34" height="34" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><ellipse cx="105" cy="75" rx="55" ry="40" fill="#FFF" stroke="#1E293B" stroke-width="4"/><ellipse cx="215" cy="75" rx="55" ry="40" fill="#FFF" stroke="#1E293B" stroke-width="4"/><ellipse cx="115" cy="150" rx="45" ry="35" fill="#FFF" stroke="#1E293B" stroke-width="4"/><ellipse cx="205" cy="150" rx="45" ry="35" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="150" y="50" width="20" height="125" rx="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><path d="M70,110 L105,60 L215,60 L250,110 Z" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="40" y="110" width="240" height="55" rx="14" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="95" cy="170" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="225" cy="170" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><rect x="154" y="125" width="12" height="85" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="160" cy="45" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="205" cy="85" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="160" cy="125" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="115" cy="85" r="26" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="160" cy="85" r="24" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><polygon points="225,110 295,55 295,165" fill="#FFF" stroke="#1E293B" stroke-width="4"/><ellipse cx="145" cy="110" rx="95" ry="55" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="145,55 120,22 170,22" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="90" cy="95" r="12" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><polygon points="60,145 260,145 225,200 95,200" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="155,25 155,135 80,135" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="168,45 168,135 235,135" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><rect x="142" y="175" width="36" height="35" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="160,85 75,175 245,175" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="160,30 95,110 225,110" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><rect x="115" y="25" width="90" height="65" rx="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="95" y="95" width="130" height="90" rx="12" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="140" cy="55" r="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="180" cy="55" r="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="115" y="185" width="30" height="28" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="175" y="185" width="30" height="28" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><rect x="75" y="135" width="170" height="65" rx="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="105" y="80" width="110" height="55" rx="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/><rect x="154" y="35" width="12" height="45" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="160" cy="24" r="10" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>',
                '<svg viewBox="0 0 320 220" style="width:min(82vw, 580px); height:auto; display:block;"><ellipse cx="160" cy="125" rx="68" ry="80" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="135" cy="95" r="20" fill="#FFF" stroke="#1E293B" stroke-width="4"/><circle cx="185" cy="95" r="20" fill="#FFF" stroke="#1E293B" stroke-width="4"/><polygon points="160,115 148,132 172,132" fill="#FFF" stroke="#1E293B" stroke-width="4"/></svg>'
            ];

            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn-ui';
            nextBtn.style.cssText = 'display:none; background:#DCFCE7; border-color:#16A34A; font-size:1.3rem; padding:12px 30px;';
            nextBtn.innerText = '✓ GATAVS!';
            nextBtn.onclick = () => {
                nextBtn.style.display = 'none';
                feedback.style.color = '#16A34A';
                feedback.innerText = `🌟 MALACIS! Izkrāsota: ${picNames[picIdx]}!`;
                setTimeout(() => { currentTaskIndex++; loadTask(); }, 1500);
            };

            const artBox = document.createElement('div');
            artBox.style.cssText = 'background:#FFFFFF; padding:16px 24px; border-radius:24px; border:3px solid #CBD5E1; cursor:pointer;';
            artBox.innerHTML = svgs[picIdx];
            artBox.querySelectorAll('polygon, rect, ellipse, circle, path').forEach(shape => {
                shape.onclick = () => {
                    shape.setAttribute('fill', activeColor);
                    nextBtn.style.display = 'inline-flex';
                };
            });

            wrap.appendChild(palRow);
            wrap.appendChild(artBox);
            wrap.appendChild(nextBtn);
            optionsRow.appendChild(wrap);
            return;
        }

        // 2. IZKRĀSO PĒC PARAUGA (Lieli 88x88 kvadrāti ekrāna centrā)
        if (currentTopic.tips === 'art_paraugs') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            qEl.innerText = '🖌️ IZKRĀSO LABO KVADRĀTU TIEŠI TĀPAT KĀ PARAUGU!';
            currentQuestionText = 'Izkrāso labo kvadrātu tieši tāpat kā paraugu!';

            let activeColor = palette[0];
            const cols = currentLevel === 1 ? 2 : 3;
            const sz = currentLevel === 3 ? 78 : 92;
            const userColors = new Array(task.paraugs.length).fill('#FFFFFF');

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px; width:fit-content; margin:0 auto;';

            const palRow = document.createElement('div');
            palRow.style.cssText = 'display:flex; gap:14px;';
            palette.slice(0, 6).forEach((col, idx) => {
                const b = document.createElement('button');
                b.style.cssText = `width:54px; height:54px; border-radius:50%; background:${col}; border:${idx===0 ? '5px solid #0F172A' : '3px solid #94A3B8'}; cursor:pointer;`;
                b.onclick = () => {
                    activeColor = col;
                    palRow.querySelectorAll('button').forEach(x => x.style.border = '3px solid #94A3B8');
                    b.style.border = '5px solid #0F172A';
                };
                palRow.appendChild(b);
            });

            const boardsRow = document.createElement('div');
            boardsRow.style.cssText = 'display:flex; gap:44px; align-items:center; flex-wrap:wrap; justify-content:center;';

            const sampleGrid = document.createElement('div');
            sampleGrid.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, ${sz}px); gap:10px; background:#E2E8F0; padding:14px; border-radius:20px; border:3px solid #94A3B8;`;
            task.paraugs.forEach(c => {
                const cell = document.createElement('div');
                cell.style.cssText = `width:${sz}px; height:${sz}px; border-radius:14px; background:${c}; border:2px solid #64748B;`;
                sampleGrid.appendChild(cell);
            });

            const userGrid = document.createElement('div');
            userGrid.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, ${sz}px); gap:10px; background:#CBD5E1; padding:14px; border-radius:20px; border:3px solid #64748B;`;
            task.paraugs.forEach((targetCol, idx) => {
                const cell = document.createElement('button');
                cell.style.cssText = `width:${sz}px; height:${sz}px; border-radius:14px; background:#FFFFFF; border:3px solid #475569; cursor:pointer;`;
                cell.onclick = () => {
                    cell.style.background = activeColor;
                    userColors[idx] = activeColor;
                    if (userColors.every((val, i) => val === task.paraugs[i])) {
                        feedback.style.color = '#16A34A';
                        feedback.innerText = '🌟 PRECĪZI! Krāsas pilnībā sakrīt!';
                        setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                    }
                };
                userGrid.appendChild(cell);
            });

            boardsRow.appendChild(sampleGrid);
            boardsRow.appendChild(userGrid);
            wrap.appendChild(palRow);
            wrap.appendChild(boardsRow);
            optionsRow.appendChild(wrap);
            return;
        }

        // 3. SIMETRIJAS BURVIS (Liels centrēts kvadrāts/taisnstūris ekrāna vidū!)
        if (currentTopic.tips === 'art_simetrija') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            qEl.innerText = '🪞 PABEIDZ ZĪMĒJUMA OTRU PUSI SPOGUĻATTĒLĀ!';
            currentQuestionText = 'Pabeidz zīmējuma otru pusi spoguļattēlā!';

            const rows = task.kreisa.length;
            const halfCols = task.kreisa[0].length;
            const sz = rows >= 5 ? 72 : 84;
            const userRight = Array.from({ length: rows }, () => new Array(halfCols).fill(0));

            const board = document.createElement('div');
            board.style.cssText = 'display:flex; gap:14px; background:#E2E8F0; padding:18px; border-radius:24px; border:3px solid #94A3B8; width:fit-content; margin:0 auto;';

            const leftGrid = document.createElement('div');
            leftGrid.style.cssText = `display:grid; grid-template-columns:repeat(${halfCols}, ${sz}px); gap:8px;`;
            task.kreisa.forEach(r => r.forEach(v => {
                const c = document.createElement('div');
                c.style.cssText = `width:${sz}px; height:${sz}px; border-radius:12px; background:${v ? task.krasa : '#FFFFFF'}; border:2px solid #94A3B8;`;
                leftGrid.appendChild(c);
            }));

            const axis = document.createElement('div');
            axis.style.cssText = 'width:6px; background:#EF4444; border-radius:4px;';

            const rightGrid = document.createElement('div');
            rightGrid.style.cssText = `display:grid; grid-template-columns:repeat(${halfCols}, ${sz}px); gap:8px;`;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < halfCols; c++) {
                    const btn = document.createElement('button');
                    btn.style.cssText = `width:${sz}px; height:${sz}px; border-radius:12px; background:#FFFFFF; border:3px dashed #64748B; cursor:pointer;`;
                    btn.onclick = () => {
                        userRight[r][c] = userRight[r][c] ? 0 : 1;
                        btn.style.background = userRight[r][c] ? task.krasa : '#FFFFFF';
                        let ok = true;
                        for (let rr = 0; rr < rows; rr++) {
                            for (let cc = 0; cc < halfCols; cc++) {
                                if (userRight[rr][cc] !== task.kreisa[rr][halfCols - 1 - cc]) ok = false;
                            }
                        }
                        if (ok) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 BRĪNIŠĶĪGI! Pilnīga simetrija!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                        }
                    };
                    rightGrid.appendChild(btn);
                }
            }

                        const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; justify-content:center; width:100%;';
            board.appendChild(leftGrid);
            board.appendChild(axis);
            board.appendChild(rightGrid);
            wrap.appendChild(board);
            optionsRow.appendChild(wrap);
            return;

        }
        // 4. KAS PASLĒPIES? (Liels 740x430 savienošanas laukums)
        if (currentTopic.tips === 'art_punkti') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            qEl.innerText = '🔢 UZKLIĶŠĶINI UZ PUNKTIEM SECĪBĀ NO 1!';
            currentQuestionText = 'Uzklikšķini uz punktiem secībā no viens!';

            const svgNS = 'http://www.' + 'w3.org/2000/svg';
            const wrap = document.createElement('div');
            wrap.style.cssText = 'position:relative; width:min(88vw, 740px); height:430px; background:#FFFFFF; border:3px solid #94A3B8; border-radius:24px; margin:0 auto;';

            const svg = document.createElementNS(svgNS, 'svg');
            svg.setAttribute('viewBox', '0 0 500 290');
            svg.style.cssText = 'width:100%; height:100%; display:block;';
            wrap.appendChild(svg);

            let nextStep = 0;
            const totalDots = task.punkti.length - 1;

            for (let i = 0; i < totalDots; i++) {
                const [x, y] = task.punkti[i];
                const g = document.createElementNS(svgNS, 'g');
                g.style.cursor = 'pointer';

                const circle = document.createElementNS(svgNS, 'circle');
                circle.setAttribute('cx', x);
                circle.setAttribute('cy', y);
                circle.setAttribute('r', '22');
                circle.setAttribute('fill', i === 0 ? '#FEF08A' : '#E2E8F0');
                circle.setAttribute('stroke', '#1E293B');
                circle.setAttribute('stroke-width', '3');

                const txt = document.createElementNS(svgNS, 'text');
                txt.setAttribute('x', x);
                txt.setAttribute('y', y + 7);
                txt.setAttribute('text-anchor', 'middle');
                txt.setAttribute('font-size', '20');
                txt.setAttribute('font-weight', 'bold');
                txt.textContent = i + 1;

                g.appendChild(circle);
                g.appendChild(txt);

                g.onclick = () => {
                    if (i !== nextStep) return;
                    circle.setAttribute('fill', '#86EFAC');
                    if (nextStep > 0) {
                        const [px, py] = task.punkti[nextStep - 1];
                        const line = document.createElementNS(svgNS, 'line');
                        line.setAttribute('x1', px);
                        line.setAttribute('y1', py);
                        line.setAttribute('x2', x);
                        line.setAttribute('y2', y);
                        line.setAttribute('stroke', '#2563EB');
                        line.setAttribute('stroke-width', '6');
                        line.setAttribute('stroke-linecap', 'round');
                        svg.insertBefore(line, svg.firstChild);
                    }
                    nextStep++;
                    if (nextStep === totalDots) {
                        const [lx, ly] = task.punkti[totalDots - 1];
                        const [fx, fy] = task.punkti[0];
                        const closeLine = document.createElementNS(svgNS, 'line');
                        closeLine.setAttribute('x1', lx);
                        closeLine.setAttribute('y1', ly);
                        closeLine.setAttribute('x2', fx);
                        closeLine.setAttribute('y2', fy);
                        closeLine.setAttribute('stroke', '#16A34A');
                        closeLine.setAttribute('stroke-width', '6');
                        svg.insertBefore(closeLine, svg.firstChild);

                        feedback.style.color = '#16A34A';
                        feedback.innerText = `🌟 MALACIS! Tas ir: ${task.nosaukums}!`;
                        setTimeout(() => { currentTaskIndex++; loadTask(); }, 1600);
                    }
                };
                svg.appendChild(g);
            }
            optionsRow.appendChild(wrap);
            return;
        }
        // 5. PĀRVILKT LĪNIJAS UN RAKSTUS (1. un 2. LĪMENIS — liels 780x360 laukums)
        if (currentTopic.tips === 'art_linijas' && (currentLevel === 1 || currentLevel === 2)) {
            const task = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:14px; width:fit-content; margin:0 auto;';

            function drawShape(ctx, cx, cy, s) {
                ctx.beginPath();
                if (task.tips === 'taisna') { ctx.moveTo(cx - 220 * s, cy); ctx.lineTo(cx + 220 * s, cy); }
                else if (task.tips === 'aplis') { ctx.arc(cx, cy, 115 * s, 0, Math.PI * 2); }
                else if (task.tips === 'vilni') {
                    ctx.moveTo(cx - 220 * s, cy);
                    for (let dx = -220; dx <= 220; dx += 5) ctx.lineTo(cx + dx * s, cy + Math.sin((dx + 220) * 0.03) * 65 * s);
                } else if (task.tips === 'zigzags') {
                    ctx.moveTo(cx - 220 * s, cy + 60 * s); ctx.lineTo(cx - 110 * s, cy - 65 * s);
                    ctx.lineTo(cx, cy + 60 * s); ctx.lineTo(cx + 110 * s, cy - 65 * s); ctx.lineTo(cx + 220 * s, cy + 60 * s);
                } else if (task.tips === 'spirale') {
                    for (let a = 0; a < 16; a += 0.1) {
                        const r = a * 6.8 * s;
                        const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
                        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                    }
                } else if (task.tips === 'sirds') {
                    ctx.moveTo(cx, cy + 95 * s);
                    ctx.bezierCurveTo(cx - 165 * s, cy - 10 * s, cx - 115 * s, cy - 115 * s, cx, cy - 45 * s);
                    ctx.bezierCurveTo(cx + 115 * s, cy - 115 * s, cx + 165 * s, cy - 10 * s, cx, cy + 95 * s);
                } else if (task.tips === 'kvadrats') { ctx.rect(cx - 105 * s, cy - 105 * s, 210 * s, 210 * s); }
                else if (task.tips === 'trijsturis') {
                    ctx.moveTo(cx, cy - 110 * s); ctx.lineTo(cx + 125 * s, cy + 95 * s); ctx.lineTo(cx - 125 * s, cy + 95 * s); ctx.closePath();
                } else if (task.tips === 'loks') { ctx.arc(cx, cy + 45 * s, 135 * s, Math.PI, 0); }
                else if (task.tips === 'zvaigzne') {
                    for (let i = 0; i <= 10; i++) {
                        const r = (i % 2 === 0 ? 120 : 52) * s;
                        const ang = -Math.PI / 2 + i * Math.PI / 5;
                        const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r;
                        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                    }
                }
                ctx.stroke();
            }

            qEl.innerText = currentLevel === 1
                ? `〰️ PĀRVELC LĪNIJU: ${task.nosaukums}`
                : `✏️ UZZĪMĒ BLAKUS TĀDU PAŠU: ${task.nosaukums}`;
            currentQuestionText = qEl.innerText;

            const canvas = document.createElement('canvas');
            canvas.width = currentLevel === 1 ? 740 : 840;
            canvas.height = 360;
            canvas.style.cssText = 'background:#FFFFFF; border:3px solid #94A3B8; border-radius:22px; touch-action:none; cursor:crosshair; max-width:92vw;';
            const ctx = canvas.getContext('2d');

            function resetCanvas() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.save();
                if (currentLevel === 1) {
                    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 12; ctx.setLineDash([16, 16]); ctx.lineCap = 'round';
                    drawShape(ctx, 370, 180, 1);
                } else {
                    ctx.strokeStyle = '#EF4444'; ctx.lineWidth = 10; ctx.lineCap = 'round';
                    drawShape(ctx, 210, 180, 0.72);
                    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
                    ctx.beginPath(); ctx.moveTo(420, 20); ctx.lineTo(420, 340); ctx.stroke();
                }
                ctx.restore();
            }
            resetCanvas();

            let drawing = false;
            const getPos = (e) => {
                const rect = canvas.getBoundingClientRect();
                const t = e.touches ? e.touches[0] : e;
                return { x: (t.clientX - rect.left) * (canvas.width / rect.width), y: (t.clientY - rect.top) * (canvas.height / rect.height) };
            };
            canvas.addEventListener('pointerdown', (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
            canvas.addEventListener('pointermove', (e) => {
                if (!drawing) return;
                const p = getPos(e);
                ctx.strokeStyle = '#2563EB'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.setLineDash([]);
                ctx.lineTo(p.x, p.y); ctx.stroke();
            });
            window.addEventListener('pointerup', () => { drawing = false; });

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex; gap:14px;';
            btnRow.innerHTML = `<button class="btn-ui" style="background:#FEE2E2; padding:12px 22px;" id="clearLineBtn">🗑 Notīrīt</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:12px 24px;" id="nextLineBtn">✓ GATAVS! Nākamais</button>`;
            wrap.appendChild(canvas);
            wrap.appendChild(btnRow);
            optionsRow.appendChild(wrap);
            document.getElementById('clearLineBtn').onclick = resetCanvas;
            document.getElementById('nextLineBtn').onclick = () => {
                feedback.style.color = '#16A34A';
                feedback.innerText = '🌟 MALACIS!';
                setTimeout(() => { currentTaskIndex++; loadTask(); }, 600);
            };
            return;
        }
        // 5B. PĀRVILKT RAKSTUS (3. LĪMENIS: lieli 340x340 9-punktu režģi)
        if (currentTopic.tips === 'art_linijas') {
            const task = currentTopic.rezgi[currentTaskIndex % currentTopic.rezgi.length];
            qEl.innerText = `💠 SAVIENO PUNKTUS PĒC PARAUGA: ${task.nosaukums}`;
            currentQuestionText = `Savieno punktus pēc parauga: ${task.nosaukums}`;

            const coords = [[60,60],[170,60],[280,60],[60,170],[170,170],[280,170],[60,280],[170,280],[280,280]];
            const targetEdges = task.savienojumi.map(([a, b]) => a < b ? `${a}-${b}` : `${b}-${a}`);
            const userEdges = new Set();
            let selectedDot = null;

            function splitSegment(a, b) {
                const r1 = Math.floor(a / 3), c1 = a % 3;
                const r2 = Math.floor(b / 3), c2 = b % 3;
                if (Math.abs(r1 - r2) % 2 === 0 && Math.abs(c1 - c2) % 2 === 0 && a !== b) {
                    const mid = ((r1 + r2) / 2) * 3 + ((c1 + c2) / 2);
                    const k1 = a < mid ? `${a}-${mid}` : `${mid}-${a}`;
                    const k2 = mid < b ? `${mid}-${b}` : `${b}-${mid}`;
                    return [k1, k2];
                }
                return [a < b ? `${a}-${b}` : `${b}-${a}`];
            }

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:16px; width:fit-content; margin:0 auto;';
            const boards = document.createElement('div');
            boards.style.cssText = 'display:flex; gap:36px; flex-wrap:wrap; justify-content:center;';

            function makeGrid(interactive) {
                const c = document.createElement('canvas');
                c.width = 340; c.height = 340;
                c.style.cssText = 'background:#FFFFFF; border:3px solid #94A3B8; border-radius:22px; cursor:' + (interactive ? 'pointer' : 'default') + ';';
                const ctx = c.getContext('2d');
                const edges = interactive ? [...userEdges].map(s => s.split('-').map(Number)) : task.savienojumi;
                ctx.strokeStyle = interactive ? '#2563EB' : '#EF4444';
                ctx.lineWidth = 10; ctx.lineCap = 'round';
                edges.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(coords[a][0], coords[a][1]); ctx.lineTo(coords[b][0], coords[b][1]); ctx.stroke(); });
                coords.forEach(([x, y], idx) => {
                    ctx.fillStyle = (interactive && selectedDot === idx) ? '#EAB308' : '#1E293B';
                    ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill();
                });
                if (interactive) {
                    c.onclick = (e) => {
                        const rect = c.getBoundingClientRect();
                        const clickX = (e.clientX - rect.left) * (c.width / rect.width);
                        const clickY = (e.clientY - rect.top) * (c.height / rect.height);
                        const hit = coords.findIndex(([x, y]) => Math.hypot(clickX - x, clickY - y) < 34);
                        if (hit === -1) return;
                        if (selectedDot === null) { selectedDot = hit; redrawUser(); }
                        else if (selectedDot === hit) { selectedDot = null; redrawUser(); }
                        else {
                            const segs = splitSegment(selectedDot, hit);
                            const allExist = segs.every(k => userEdges.has(k));
                            segs.forEach(k => { if (allExist) userEdges.delete(k); else userEdges.add(k); });
                            selectedDot = null; redrawUser();
                            if (targetEdges.length === userEdges.size && targetEdges.every(k => userEdges.has(k))) {
                                feedback.style.color = '#16A34A';
                                feedback.innerText = '🌟 IZCILI! Raksts precīzi atkārtots!';
                                setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                            }
                        }
                    };
                }
                return c;
            }

            const nextBtn = document.createElement('button');
            nextBtn.className = 'btn-ui';
            nextBtn.style.cssText = 'display:none; background:#DCFCE7; border-color:#16A34A; padding:12px 24px;';
            nextBtn.innerText = '✓ GATAVS! Nākamais';
            nextBtn.onclick = () => {
                if (targetEdges.length === userEdges.size && targetEdges.every(k => userEdges.has(k))) {
                    feedback.style.color = '#16A34A';
                    feedback.innerText = '🌟 IZCILI! Raksts precīzi atkārtots!';
                    setTimeout(() => { currentTaskIndex++; loadTask(); }, 900);
                } else {
                    feedback.style.color = '#DC2626';
                    feedback.innerText = '🤔 Salīdzini ar paraugu — kāda līnija vēl pietrūkst vai ir lieka!';
                }
            };

            let userCanvas = makeGrid(true);
            function redrawUser() {
                const u = makeGrid(true);
                userCanvas.replaceWith(u);
                userCanvas = u;
                nextBtn.style.display = userEdges.size > 0 ? 'inline-flex' : 'none';
            }
            boards.appendChild(makeGrid(false));
            boards.appendChild(userCanvas);

            wrap.appendChild(boards);
            wrap.appendChild(nextBtn);
            optionsRow.appendChild(wrap);
            return;
        }
        // 6. PABEIDZ ZĪMĒJUMU! (Liels 740x390 zīmēšanas laukums)
        if (currentTopic.tips === 'art_pabeidz') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            qEl.innerText = `✨ ${task.nosaukums}`;
            currentQuestionText = task.nosaukums;
            let penColor = palette[0];

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:12px; width:fit-content; margin:0 auto;';

            const palRow = document.createElement('div');
            palRow.style.cssText = 'display:flex; gap:12px;';
            palette.forEach((col, idx) => {
                const b = document.createElement('button');
                b.style.cssText = `width:48px; height:48px; border-radius:50%; background:${col}; border:${idx===0 ? '5px solid #0F172A' : '3px solid #94A3B8'}; cursor:pointer;`;
                b.onclick = () => {
                    penColor = col;
                    palRow.querySelectorAll('button').forEach(x => x.style.border = '3px solid #94A3B8');
                    b.style.border = '5px solid #0F172A';
                };
                palRow.appendChild(b);
            });

            const canvas = document.createElement('canvas');
            canvas.width = 740; canvas.height = 390;
            canvas.style.cssText = 'background:#FFFFFF; border:3px solid #94A3B8; border-radius:22px; touch-action:none; cursor:crosshair; max-width:92vw;';
            const ctx = canvas.getContext('2d');

            function drawBase() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.save();
                ctx.translate(160, 82);
                ctx.lineWidth = 5; ctx.strokeStyle = '#1E293B';
                if (task.fons === 'maja') {
                    ctx.fillStyle = '#FDE68A'; ctx.fillRect(130, 105, 160, 105); ctx.strokeRect(130, 105, 160, 105);
                    ctx.fillStyle = '#92400E'; ctx.fillRect(190, 150, 40, 60); ctx.strokeRect(190, 150, 40, 60);
                } else if (task.fons === 'masina') {
                    ctx.fillStyle = '#93C5FD'; ctx.fillRect(80, 110, 260, 50); ctx.strokeRect(80, 110, 260, 50);
                    ctx.fillRect(130, 65, 150, 45); ctx.strokeRect(130, 65, 150, 45);
                } else if (task.fons === 'saule' || task.fons === 'seja') {
                    ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(210, 115, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'puke') {
                    ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(210, 105); ctx.lineTo(210, 215); ctx.stroke();
                    ctx.fillStyle = '#FACC15'; ctx.beginPath(); ctx.arc(210, 95, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'sniegavirs') {
                    ctx.fillStyle = '#F1F5F9';
                    ctx.beginPath(); ctx.arc(210, 168, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.beginPath(); ctx.arc(210, 102, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'kakis') {
                    ctx.fillStyle = '#FED7AA'; ctx.beginPath(); ctx.arc(210, 125, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(192, 115, 5, 0, Math.PI * 2); ctx.arc(228, 115, 5, 0, Math.PI * 2); ctx.fill();
                } else if (task.fons === 'makonis') {
                    ctx.fillStyle = '#E0F2FE'; ctx.beginPath(); ctx.arc(175, 95, 34, 0, Math.PI*2); ctx.arc(215, 85, 42, 0, Math.PI*2); ctx.arc(255, 95, 34, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'egle') {
                    ctx.fillStyle = '#22C55E'; ctx.beginPath(); ctx.moveTo(210, 65); ctx.lineTo(135, 195); ctx.lineTo(285, 195); ctx.closePath(); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'abols') {
                    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(210, 125, 52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(210, 73); ctx.lineTo(210, 48); ctx.stroke();
                } else if (task.fons === 'balons') {
                    ctx.fillStyle = '#EC4899'; ctx.beginPath(); ctx.ellipse(210, 85, 42, 54, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'kruze') {
                    ctx.fillStyle = '#FDE68A'; ctx.fillRect(160, 80, 95, 115); ctx.strokeRect(160, 80, 95, 115);
                } else if (task.fons === 'zivs') {
                    ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.ellipse(195, 115, 75, 44, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'sene') {
                    ctx.fillStyle = '#EF4444'; ctx.beginPath(); ctx.arc(210, 115, 65, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'taurenis') {
                    ctx.fillStyle = '#A855F7'; ctx.beginPath(); ctx.ellipse(165, 85, 42, 32, 0, 0, Math.PI*2); ctx.ellipse(170, 145, 34, 28, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
                    ctx.fillStyle = '#1E293B'; ctx.fillRect(204, 55, 12, 115);
                } else if (task.fons === 'kugis') {
                    ctx.fillStyle = '#92400E'; ctx.beginPath(); ctx.moveTo(115, 130); ctx.lineTo(305, 130); ctx.lineTo(275, 180); ctx.lineTo(145, 180); ctx.closePath(); ctx.fill(); ctx.stroke();
                } else if (task.fons === 'torte') {
                    ctx.fillStyle = '#FBCFE8'; ctx.fillRect(120, 135, 180, 65); ctx.strokeRect(120, 135, 180, 65);
                    ctx.fillRect(150, 85, 120, 50); ctx.strokeRect(150, 85, 120, 50);
                } else if (task.fons === 'koks') {
                    ctx.fillStyle = '#92400E'; ctx.fillRect(192, 120, 36, 95); ctx.strokeRect(192, 120, 36, 95);
                } else if (task.fons === 'pulkstenis') {
                    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(210, 115, 72, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
                }
                ctx.restore();
            }
            drawBase();

            let drawing = false;
            const getPos = (e) => {
                const rect = canvas.getBoundingClientRect();
                const t = e.touches ? e.touches[0] : e;
                return { x: (t.clientX - rect.left) * (canvas.width / rect.width), y: (t.clientY - rect.top) * (canvas.height / rect.height) };
            };
            canvas.addEventListener('pointerdown', (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
            canvas.addEventListener('pointermove', (e) => {
                if (!drawing) return;
                const p = getPos(e);
                ctx.strokeStyle = penColor; ctx.lineWidth = 8; ctx.lineCap = 'round';
                ctx.lineTo(p.x, p.y); ctx.stroke();
            });
            window.addEventListener('pointerup', () => { drawing = false; });

            const btnRow = document.createElement('div');
            btnRow.style.cssText = 'display:flex; gap:14px;';
            btnRow.innerHTML = `<button class="btn-ui" style="background:#FEE2E2; padding:12px 22px;" id="clearBaseBtn">🗑 Notīrīt</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:12px 24px;" id="nextBaseBtn">✓ GATAVS! Nākamais</button>`;
            wrap.appendChild(palRow);
            wrap.appendChild(canvas);
            wrap.appendChild(btnRow);
            optionsRow.appendChild(wrap);
            document.getElementById('clearBaseBtn').onclick = drawBase;
            document.getElementById('nextBaseBtn').onclick = () => {
                feedback.style.color = '#16A34A';
                feedback.innerText = '🌟 MALACIS!';
                setTimeout(() => { currentTaskIndex++; loadTask(); }, 600);
            };
        }
    };

});
