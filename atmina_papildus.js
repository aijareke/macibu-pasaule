if (typeof KRATUVE !== 'undefined' && KRATUVE.atmina) {
    KRATUVE.atmina.temas.push(
        {
            id: "atceries_un_atrodi",
            nosaukums: "Atceries un atrodi!",
            ikona: "👀",
            apraksts: "1. līm.: 2 attēli • 2. līm.: 3 attēli • 3. līm.: 4 attēli (10 varianti)",
            tips: "sp_atceries_atrodi",
            uzdevumi: [
                { merki: ["🍎","🐕","🚗","☀️"], jauc: ["🍌","🏠","⚽","🐟","🌸","🎈"] },
                { merki: ["🐻","🌲","🍰","🚲"], jauc: ["✏️","🌙","🐸","🎒","🍓","📚"] },
                { merki: ["🚂","🎈","🐈","⏰"], jauc: ["🥕","☂️","🍓","📚","🚌","🔑"] },
                { merki: ["🦋","🌸","🧀","🚌"], jauc: ["🔑","🧦","🦉","🍎","🐟","🌊"] },
                { merki: ["🐟","🌊","🚢","🦊"], jauc: ["🍞","🎸","❄️","🪑","🍌","🐕"] },
                { merki: ["✏️","📚","🎒","🍦"], jauc: ["🐕","🚗","🌳","🥛","⚽","🌙"] },
                { merki: ["🍓","🍐","🍊","🍋"], jauc: ["🦔","🏠","🚲","🌙","🐸","🧢"] },
                { merki: ["☀️","☁️","🌧️","🌈"], jauc: ["🐈","🍰","🚂","🔑","🥕","🎸"] },
                { merki: ["🦁","🐘","🦒","🦓"], jauc: ["🍎","🚌","⏰","🌸","🐟","🎒"] },
                { merki: ["🍰","🍦","🍬","🍫"], jauc: ["🐻","🌲","🚲","☂️","✏️","🦉"] }
            ]
        },
        {
            id: "kas_mainijies",
            nosaukums: "Kas mainījies?",
            ikona: "🔍",
            apraksts: "1. līm.: 3 attēli • 2. līm.: 4 attēli • 3. līm.: 5 attēli (12 varianti)",
            tips: "sp_mainijies",
            uzdevumi: [
                { limenis: 1, pirms: ["🍎","🍌","🐕"], pec: ["🍎","🍌","🐈"], mainitsIdx: 2 },
                { limenis: 1, pirms: ["☀️","🌙","⭐"], pec: ["☀️","🌈","⭐"], mainitsIdx: 1 },
                { limenis: 1, pirms: ["🏠","🌲","🌸"], pec: ["🚗","🌲","🌸"], mainitsIdx: 0 },
                { limenis: 1, pirms: ["✏️","📚","🎒"], pec: ["✏️","📚","⚽"], mainitsIdx: 2 },
                { limenis: 2, pirms: ["🚂","✈️","🚢","🚲"], pec: ["🚂","✈️","🚗","🚲"], mainitsIdx: 2 },
                { limenis: 2, pirms: ["🐻","🦊","🐇","🦔"], pec: ["🐻","🐺","🐇","🦔"], mainitsIdx: 1 },
                { limenis: 2, pirms: ["🍓","🍐","🍊","🍋"], pec: ["🍓","🍐","🍊","🍅"], mainitsIdx: 3 },
                { limenis: 2, pirms: ["👕","👖","🧦","🧢"], pec: ["👗","👖","🧦","🧢"], mainitsIdx: 0 },
                { limenis: 3, pirms: ["🍰","🍦","🍬","🍫","🍪"], pec: ["🍰","🍦","🍬","🍎","🍪"], mainitsIdx: 3 },
                { limenis: 3, pirms: ["🎸","🥁","🎺","🎹","🎻"], pec: ["🎸","🥁","🎺","🎹","🔔"], mainitsIdx: 4 },
                { limenis: 3, pirms: ["🐕","🐈","🐇","🦔","🐿️"], pec: ["🐕","🦊","🐇","🦔","🐿️"], mainitsIdx: 1 },
                { limenis: 3, pirms: ["🍎","🍐","🍊","🍋","🍌"], pec: ["🍎","🍐","🍓","🍋","🍌"], mainitsIdx: 2 }
            ]
        },
        {
            id: "attelu_pari",
            nosaukums: "Attēlu pāri (Kas pieder kopā?)",
            ikona: "🔗",
            apraksts: "1. līm.: 4 pāri • 2. līm.: 6 pāri • 3. līm.: 8 pāri",
            tips: "sp_logiskie_pari",
            uzdevumi: [
                { pari: [["🐕","🦴"], ["🐇","🥕"], ["🐈","🐟"], ["🐝","🌸"], ["🔑","🔒"], ["🌧️","☂️"], ["✏️","📓"], ["👣","👟"]] },
                { pari: [["🪥","🦷"], ["🛌","🌙"], ["🚗","🛣️"], ["🎨","🖌️"], ["🐟","🌊"], ["🐦","🌲"], ["🐻","🍯"], ["🐭","🧀"]] }
            ]
        },
        {
            id: "skanas_un_attels",
            nosaukums: "Skaņas un attēla pāris",
            ikona: "🔊",
            apraksts: "Noklausies skaņu un izvēlies atbilstošo attēlu! (12 varianti)",
            tips: "sp_skana",
            uzdevumi: [
                { limenis: 1, skana: "Vau, vau, vau!", varianti: ["🐕","🐈"], pareiza: "🐕" },
                { limenis: 1, skana: "Ņau, ņau, murr!", varianti: ["🐈","🐕"], pareiza: "🐈" },
                { limenis: 1, skana: "Mūū, mūū!", varianti: ["🐄","🐎"], pareiza: "🐄" },
                { limenis: 1, skana: "Kikerigū!", varianti: ["🐓","🦉"], pareiza: "🐓" },
                { limenis: 2, skana: "Ū-ū, ū-ū naktī mežā!", varianti: ["🦉","🐦","🐸"], pareiza: "🦉" },
                { limenis: 2, skana: "Kvā, kvā pie dīķa!", varianti: ["🐸","🐟","🦋"], pareiza: "🐸" },
                { limenis: 2, skana: "Bzz, bzz pie puķes!", varianti: ["🐝","🐜","🐞"], pareiza: "🐝" },
                { limenis: 2, skana: "Tū-tū, čuk-čuk pa sliedēm!", varianti: ["🚂","🚲","⛵"], pareiza: "🚂" },
                { limenis: 3, skana: "Tik-tak, tik-tak pie sienas!", varianti: ["🕰️","📷","🔑","📚"], pareiza: "🕰️" },
                { limenis: 3, skana: "Dzin-dzin! Skolas zvans!", varianti: ["🔔","✏️","🎒","🪑"], pareiza: "🔔" },
                { limenis: 3, skana: "Bum, bum, bum! Sit pa bungām!", varianti: ["🥁","🎸","🎹","🎺"], pareiza: "🥁" },
                { limenis: 3, skana: "Ššš, ššš! Viļņi šalc jūrā!", varianti: ["🌊","🔥","❄️","⛰️"], pareiza: "🌊" }
            ]
        },
        {
            id: "kas_bija_pirmais",
            nosaukums: "Kas bija pirmais?",
            ikona: "⏳",
            apraksts: "1. līm.: 2 attēli • 2. līm.: 3 attēli • 3. līm.: 4 attēli",
            tips: "sp_pirmais",
            uzdevumi: [
                { virkne: ["🍎","🍌","🚗","☀️"] }, { virkne: ["🐕","🐈","🐇","🦔"] },
                { virkne: ["☀️","🌙","⭐","☁️"] }, { virkne: ["🏠","🌲","🌸","🦋"] },
                { virkne: ["🚂","✈️","🚢","🚲"] }, { virkne: ["✏️","📚","🎒","✂️"] },
                { virkne: ["🍓","🍐","🍊","🍋"] }, { virkne: ["🐻","🦊","🦔","🦉"] },
                { virkne: ["🍰","🍦","🍬","🍫"] }, { virkne: ["🎸","🥁","🎺","🎹"] }
            ]
        }
    );
}
window.addEventListener('DOMContentLoaded', () => {
    const prevLoad = window.loadTask;
    window.loadTask = function() {
        const extraTypes = ['sp_atceries_atrodi', 'sp_mainijies', 'sp_logiskie_pari', 'sp_skana', 'sp_pirmais'];
        if (!currentTopic || !extraTypes.includes(currentTopic.tips)) {
            if (prevLoad) prevLoad();
            return;
        }

        const feedback = document.getElementById('feedbackMsg');
        const optionsRow = document.getElementById('optionsRow');
        const traceWrap = document.getElementById('traceWrapper');
        const symEl = document.getElementById('taskSymbol');

        feedback.innerText = '';
        optionsRow.innerHTML = '';
        traceWrap.style.display = 'none';
        symEl.style.display = 'none';

        if (currentTopic.tips === 'sp_atceries_atrodi') {
            const task = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const count = currentLevel === 1 ? 2 : (currentLevel === 2 ? 3 : 4);
            const targets = task.merki.slice(0, count);
            const pool = shuffleArray([...targets, ...task.jauc.slice(0, 8 - count)]);

            document.getElementById('taskQuestion').innerText = `👀 IEGAUMĒ ŠOS ${count} ATTĒLUS!`;
            currentQuestionText = `Iegaumē šos ${count} attēlus un nospied pogu Esmu iegaumējis!`;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:16px;';

            const memBox = document.createElement('div');
            memBox.className = 'no-big-emoji';
            memBox.style.cssText = 'display:flex; gap:18px; font-size:4.4rem; background:#FFFFFF; padding:16px 28px; border-radius:20px; border:3px solid #CBD5E1;';
            memBox.innerText = targets.join('  ');

            const startBtn = document.createElement('button');
            startBtn.className = 'btn-ui';
            startBtn.style.cssText = 'background:#FEF08A; border-color:#EAB308; font-size:1.3rem; padding:12px 24px;';
            startBtn.innerText = '🙈 Esmu iegaumējis — meklēt!';

            const grid = document.createElement('div');
            grid.style.cssText = 'display:none; grid-template-columns:repeat(4, 1fr); gap:12px; width:100%; max-width:520px;';

            let found = 0;
            startBtn.onclick = () => {
                memBox.style.display = 'none';
                startBtn.style.display = 'none';
                grid.style.display = 'grid';
                document.getElementById('taskQuestion').innerText = `🤔 ATRODI VISUS ${count} ATTĒLUS, KURI BIJA REDZAMI!`;
            };

            pool.forEach(sym => {
                const b = document.createElement('button');
                b.className = 'option-btn no-big-emoji';
                b.style.cssText = 'min-width:0; width:100%; height:92px; font-size:3.2rem; padding:0; display:flex; align-items:center; justify-content:center;';
                b.innerText = sym;
                b.onclick = () => {
                    if (b.classList.contains('correct')) return;
                    if (targets.includes(sym)) {
                        b.classList.add('correct');
                        found++;
                        if (found === targets.length) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 MALACIS! Visi attēli atrasti!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                        }
                    } else {
                        b.classList.add('wrong');
                        setTimeout(() => b.classList.remove('wrong'), 600);
                    }
                };
                grid.appendChild(b);
            });

            wrap.appendChild(memBox);
            wrap.appendChild(startBtn);
            wrap.appendChild(grid);
            optionsRow.appendChild(wrap);
            return;
        }

        if (currentTopic.tips === 'sp_mainijies') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = '🔍 KAS MAINĪJIES APAKŠĒJĀ RINDĀ? Uzspied uz tā!';
            currentQuestionText = 'Kas mainījies apakšējā rindā? Uzspied uz atšķirīgā attēla!';

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:14px;';

            const topRow = document.createElement('div');
            topRow.className = 'no-big-emoji';
            topRow.style.cssText = 'display:flex; gap:14px; background:#E2E8F0; padding:12px 20px; border-radius:18px; font-size:3.6rem;';
            task.pirms.forEach(s => {
                const sp = document.createElement('span');
                sp.style.cssText = 'width:82px; text-align:center;';
                sp.innerText = s;
                topRow.appendChild(sp);
            });

            const botRow = document.createElement('div');
            botRow.style.cssText = 'display:flex; gap:14px;';
            task.pec.forEach((s, idx) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn no-big-emoji';
                btn.style.cssText = 'min-width:86px; height:86px; font-size:3.6rem; padding:0; display:flex; align-items:center; justify-content:center;';
                btn.innerText = s;
                btn.onclick = () => checkAnswer(btn, idx, task.mainitsIdx);
                botRow.appendChild(btn);
            });

            wrap.appendChild(topRow);
            wrap.appendChild(botRow);
            optionsRow.appendChild(wrap);
            return;
        }
        if (currentTopic.tips === 'sp_logiskie_pari') {
            const setObj = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const pairsCount = currentLevel === 1 ? 4 : (currentLevel === 2 ? 6 : 8);
            const chosenPairs = setObj.pari.slice(0, pairsCount);

            const cards = [];
            chosenPairs.forEach((pair, pairId) => {
                cards.push({ sym: pair[0], pairId });
                cards.push({ sym: pair[1], pairId });
            });
            const deck = shuffleArray(cards);

            document.getElementById('taskQuestion').innerText = `🔗 ATRODI VISUS ${pairsCount} SAISTĪTOS PĀRUS!`;
            currentQuestionText = `Atrodi visus ${pairsCount} saistītos pārus!`;

            const grid = document.createElement('div');
            grid.style.cssText = 'display:grid; grid-template-columns:repeat(4, 1fr); gap:14px; width:100%; max-width:580px; margin:0 auto;';

            let flipped = [];
            let matched = 0;
            let lock = false;

            deck.forEach(item => {
                const b = document.createElement('button');
                b.className = 'option-btn memo-card';
                b.style.cssText = 'min-width:0; width:100%; height:92px; font-size:2.4rem; padding:0; display:flex; align-items:center; justify-content:center; background:#FEF3C7 !important; border-color:#F59E0B !important;';
                b.innerText = '★';
                b.onclick = () => {
                    if (lock || b.dataset.open === '1') return;
                    b.dataset.open = '1';
                    b.style.background = '#FFFFFF !important';
                    b.style.fontSize = '3.2rem';
                    b.innerText = item.sym;
                    flipped.push({ btn: b, item });

                    if (flipped.length === 2) {
                        lock = true;
                        const [a, c] = flipped;
                        if (a.item.pairId === c.item.pairId) {
                            matched++;
                            a.btn.classList.add('correct');
                            c.btn.classList.add('correct');
                            flipped = [];
                            lock = false;
                            if (matched === pairsCount) {
                                feedback.style.color = '#16A34A';
                                feedback.innerText = '🌟 MALACIS! Visi pāri savienoti!';
                                setTimeout(() => { currentTaskIndex++; loadTask(); }, 1500);
                            }
                        } else {
                            setTimeout(() => {
                                a.btn.dataset.open = '0';
                                c.btn.dataset.open = '0';
                                a.btn.style.background = '#FEF3C7 !important';
                                c.btn.style.background = '#FEF3C7 !important';
                                a.btn.style.fontSize = '2.4rem';
                                c.btn.style.fontSize = '2.4rem';
                                a.btn.innerText = '★';
                                c.btn.innerText = '★';
                                flipped = [];
                                lock = false;
                            }, 950);
                        }
                    }
                };
                grid.appendChild(b);
            });
            optionsRow.appendChild(grid);
            return;
        }

        if (currentTopic.tips === 'sp_skana') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = '🔊 NOKLAUSIES SKAŅU UN ATRODI ATTĒLU!';
            currentQuestionText = task.skana;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px;';

            const playBtn = document.createElement('button');
            playBtn.className = 'btn-ui';
            playBtn.style.cssText = 'background:#DBEAFE; border-color:#2563EB; font-size:1.45rem; padding:16px 32px;';
            playBtn.innerText = '🔊 Atskaņot skaņu';
            playBtn.onclick = () => speakQuestion();

            const row = document.createElement('div');
            row.style.cssText = 'display:flex; gap:18px; flex-wrap:wrap; justify-content:center;';

            shuffleArray(task.varianti).forEach(opt => {
                const b = document.createElement('button');
                b.className = 'option-btn no-big-emoji';
                b.style.cssText = 'min-width:120px; height:110px; font-size:4.2rem; justify-content:center;';
                b.innerText = opt;
                b.onclick = () => checkAnswer(b, opt, task.pareiza);
                row.appendChild(b);
            });

            wrap.appendChild(playBtn);
            wrap.appendChild(row);
            optionsRow.appendChild(wrap);
            setTimeout(() => speakQuestion(), 300);
            return;
        }

        if (currentTopic.tips === 'sp_pirmais') {
            const task = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const len = currentLevel === 1 ? 2 : (currentLevel === 2 ? 3 : 4);
            const activeSeq = task.virkne.slice(0, len);

            document.getElementById('taskQuestion').innerText = '⏳ SKATIES, KURŠ ATTĒLS PARĀDĀS PIRMAIS!';
            currentQuestionText = 'Kurš attēls parādījās pirmais?';

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:16px;';

            const stage = document.createElement('div');
            stage.className = 'no-big-emoji';
            stage.style.cssText = 'width:150px; height:150px; background:#FFFFFF; border:4px solid #3B82F6; border-radius:24px; display:flex; align-items:center; justify-content:center; font-size:5.2rem;';
            stage.innerText = '👀';

            const ansRow = document.createElement('div');
            ansRow.style.cssText = 'display:none; gap:16px; flex-wrap:wrap; justify-content:center;';

            shuffleArray(activeSeq).forEach(opt => {
                const b = document.createElement('button');
                b.className = 'option-btn no-big-emoji';
                b.style.cssText = 'min-width:110px; height:100px; font-size:3.6rem; justify-content:center;';
                b.innerText = opt;
                b.onclick = () => checkAnswer(b, opt, activeSeq[0]);
                ansRow.appendChild(b);
            });

            wrap.appendChild(stage);
            wrap.appendChild(ansRow);
            optionsRow.appendChild(wrap);

            activeSeq.forEach((sym, i) => {
                setTimeout(() => { stage.innerText = sym; }, 500 + i * 1100);
            });
            setTimeout(() => {
                stage.innerText = '❓';
                document.getElementById('taskQuestion').innerText = '🤔 KURŠ ATTĒLS PARĀDĪJĀS PIRMAIS?';
                ansRow.style.display = 'flex';
            }, 500 + activeSeq.length * 1100);
        }
    };
});
