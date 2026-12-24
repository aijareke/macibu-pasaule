if (typeof KRATUVE !== 'undefined') {
    KRATUVE.atmina = {
        nosaukums: "Atmiņas spēles",
        temas: [
            {
                id: "enu_detektivs",
                nosaukums: "Ēnu detektīvs",
                ikona: "👤",
                apraksts: "Atrodi īsto ēnu un uzliec attēlu tai virsū! (12 varianti)",
                tips: "sp_enas",
                uzdevumi: [
                    // 1. LĪMENIS (2 atšķirīgas formas)
                    { limenis: 1, jautajums: "KURAM PIEDER ŠĪ ĒNA?", ena: "🐇", varianti: ["🐇", "🐟"], pareiza: "🐇" },
                    { limenis: 1, jautajums: "KURAM PIEDER ŠĪ ĒNA?", ena: "🍎", varianti: ["🍎", "🍌"], pareiza: "🍎" },
                    { limenis: 1, jautajums: "KURAM PIEDER ŠĪ ĒNA?", ena: "🚗", varianti: ["🚗", "🌳"], pareiza: "🚗" },
                    { limenis: 1, jautajums: "KURAM PIEDER ŠĪ ĒNA?", ena: "🦋", varianti: ["🦋", "⚽"], pareiza: "🦋" },
                    // 2. LĪMENIS (3 līdzīgākas formas)
                    { limenis: 2, jautajums: "UZLIEZ ATTĒLU UZ ĪSTĀS ĒNAS!", ena: "🐘", varianti: ["🐘", "🐻", "🐖"], pareiza: "🐘" },
                    { limenis: 2, jautajums: "UZLIEZ ATTĒLU UZ ĪSTĀS ĒNAS!", ena: "🦉", varianti: ["🦉", "🐧", "🐓"], pareiza: "🦉" },
                    { limenis: 2, jautajums: "UZLIEZ ATTĒLU UZ ĪSTĀS ĒNAS!", ena: "🚂", varianti: ["🚂", "🚌", "🚜"], pareiza: "🚂" },
                    { limenis: 2, jautajums: "UZLIEZ ATTĒLU UZ ĪSTĀS ĒNAS!", ena: "🎸", varianti: ["🎸", "🎻", "🔑"], pareiza: "🎸" },
                    // 3. LĪMENIS (4 ļoti līdzīgi silueti!)
                    { limenis: 3, jautajums: "ATRODI PRECĪZO SILUETU!", ena: "🦊", varianti: ["🦊", "🐺", "🐕", "🐈"], pareiza: "🦊" },
                    { limenis: 3, jautajums: "ATRODI PRECĪZO SILUETU!", ena: "🦒", varianti: ["🦒", "🐎", "🦓", "🦌"], pareiza: "🦒" },
                    { limenis: 3, jautajums: "ATRODI PRECĪZO SILUETU!", ena: "🍐", varianti: ["🍐", "🍎", "🍋", "🍑"], pareiza: "🍐" },
                    { limenis: 3, jautajums: "ATRODI PRECĪZO SILUETU!", ena: "🚁", varianti: ["🚁", "✈️", "🚀", "🛸"], pareiza: "🚁" }
                ]
            },
            {
                id: "memo_pari",
                nosaukums: "MEMO — Atrodi pārus",
                ikona: "🃏",
                apraksts: "1. līm.: 4 pāri • 2. līm.: 6 pāri • 3. līm.: 8 pāri",
                tips: "sp_memo",
                uzdevumi: [
                    { komplekts: ["🍎","🍌","🚗","☀️","⚽","🌸","🎈","🍰"] },
                    { komplekts: ["🏠","🌲","🚂","✈️","🚲","🎸","🕰️","📚"] },
                    { komplekts: ["🍓","🍐","🍊","🍋","🥕","🍅","🧀","🍦"] },
                    { komplekts: ["👕","👖","🧦","🧢","🧣","🧤","👟","🎒"] }
                ]
            },
            {
                id: "dzivnieku_pari",
                nosaukums: "Dzīvnieku pāri (MEMO)",
                ikona: "🐾",
                apraksts: "Atrodi vienādos dzīvniekus un putnus! (4, 6 vai 8 pāri)",
                tips: "sp_memo",
                uzdevumi: [
                    { komplekts: ["🐕","🐈","🐻","🦊","🐇","🦔","🦉","🐸"] },
                    { komplekts: ["🐘","🦒","🦓","🦁","🐅","🐒","🐧","🐬"] },
                    { komplekts: ["🐄","🐎","🐖","🐑","🐓","🐤","🦆","🐝"] },
                    { komplekts: ["🐢","🐍","🐊","🦈","🐙","🦀","🦋","🐞"] }
                ]
            },
            {
                id: "kas_pazudis",
                nosaukums: "Kas pazudis?",
                ikona: "🪄",
                apraksts: "Iegaumē attēlus — viens pazudīs! (12 varianti)",
                tips: "sp_pazudis",
                uzdevumi: [
                    { limenis: 1, visi: ["🍎","🍌","🐕"], pazudis: "🍌", varianti: ["🍌","🚗"] },
                    { limenis: 1, visi: ["☀️","🌙","⭐"], pazudis: "⭐", varianti: ["⭐","🏠"] },
                    { limenis: 1, visi: ["🚗","🚌","🚲"], pazudis: "🚗", varianti: ["🚗","⚽"] },
                    { limenis: 1, visi: ["🐈","🐟","🥛"], pazudis: "🐟", varianti: ["🐟","🌲"] },
                    { limenis: 2, visi: ["🐻","🦊","🐇","🦔"], pazudis: "🦔", varianti: ["🦔","🦉","🐸"] },
                    { limenis: 2, visi: ["✏️","📚","🎒","✂️"], pazudis: "🎒", varianti: ["🎒","🪑","🍎"] },
                    { limenis: 2, visi: ["🍓","🍐","🍊","🍋"], pazudis: "🍊", varianti: ["🍊","🥕","🍞"] },
                    { limenis: 2, visi: ["👕","👖","🧦","🧢"], pazudis: "🧦", varianti: ["🧦","🧤","👟"] },
                    { limenis: 3, visi: ["🏠","🌲","🌸","🦋","🐝","☀️"], pazudis: "🦋", varianti: ["🦋","🐦","🍄","🌊"] },
                    { limenis: 3, visi: ["🚂","✈️","🚢","🚗","🚌","🚲"], pazudis: "🚢", varianti: ["🚢","🚁","🚦","🏠"] },
                    { limenis: 3, visi: ["🍰","🍦","🍬","🍫","🍎","🍌"], pazudis: "🍬", varianti: ["🍬","🧀","🥚","🥛"] },
                    { limenis: 3, visi: ["🎸","🥁","🎺","🎹","🎻","🔔"], pazudis: "🎺", varianti: ["🎺","🔔","📻","🎧"] }
                ]
            },
            {
                id: "atminas_seciba",
                nosaukums: "Atmiņas secība",
                ikona: "💡",
                apraksts: "Iegaumē, kādā secībā iedegas krāsas, un atkārto!",
                tips: "sp_seciba",
                uzdevumi: [ { nosaukums: "Krāsu atmiņa" } ]
            }
        ]
    };
}
window.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('mainMenu');
    if (menu && !document.getElementById('cardAtmina')) {
        const card = menu.firstElementChild.cloneNode(true);
        card.id = 'cardAtmina';
        card.style.borderColor = '#C084FC';
        card.style.backgroundColor = '#FAF5FF';
        const divs = card.querySelectorAll('div');
        if (divs[0]) divs[0].innerText = '🧠';
        if (divs[1]) {
            divs[1].innerHTML = '<div style="font-size:1.55rem; font-weight:800; margin-bottom:4px;">Atmiņas spēles</div><div style="font-size:1rem; font-weight:400; color:#475569;">Ēnas, MEMO pāri, Kas pazudis?, Atmiņas secība</div>';
        }
        card.onclick = () => openSubject('atmina');
        const commCard = menu.querySelector('a[href="runa_ar_mani.html"]');
        if (commCard) menu.insertBefore(card, commCard);
        else menu.appendChild(card);
    }

    const origLoadTask = window.loadTask;
    window.loadTask = function() {
        if (!currentTopic || !['sp_enas', 'sp_memo', 'sp_pazudis', 'sp_seciba'].includes(currentTopic.tips)) {
            if (origLoadTask) origLoadTask();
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

        if (currentTopic.tips === 'sp_enas') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = task.jautajums;
            currentQuestionText = task.jautajums;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:20px; width:100%;';

            const shadowBox = document.createElement('div');
            shadowBox.className = 'no-big-emoji';
            shadowBox.style.cssText = 'position:relative; width:160px; height:160px; background:#E2E8F0; border:4px dashed #64748B; border-radius:26px; display:flex; align-items:center; justify-content:center; font-size:6.2rem;';
            shadowBox.innerHTML = `<span style="filter:brightness(0) opacity(0.85);">${task.ena}</span>`;

            const choicesRow = document.createElement('div');
            choicesRow.style.cssText = 'display:flex; gap:20px; flex-wrap:wrap; justify-content:center;';

            shuffleArray(task.varianti).forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'option-btn no-big-emoji';
                btn.style.cssText = 'min-width:120px; height:110px; font-size:4.2rem; padding:10px; justify-content:center; align-items:center;';
                btn.innerText = opt;
                btn.onclick = () => {
                    if (opt === task.pareiza) {
                        btn.classList.add('correct');
                        shadowBox.style.border = '4px solid #16A34A';
                        shadowBox.style.background = '#DCFCE7';
                        shadowBox.innerHTML = `<span style="position:absolute; filter:brightness(0) opacity(0.25); transform:scale(1.06);">${task.ena}</span><span style="position:relative; z-index:2;">${opt}</span>`;
                        feedback.style.color = '#16A34A';
                        feedback.innerText = '🌟 PRECĪZI! Kontūra pilnībā sakrīt!';
                        setTimeout(() => { currentTaskIndex++; loadTask(); }, 1500);
                    } else {
                        btn.classList.add('wrong');
                        feedback.style.color = '#DC2626';
                        feedback.innerText = '🤔 Paskaties uz formu — šis neder!';
                        setTimeout(() => btn.classList.remove('wrong'), 700);
                    }
                };
                choicesRow.appendChild(btn);
            });

            wrap.appendChild(shadowBox);
            wrap.appendChild(choicesRow);
            optionsRow.appendChild(wrap);
            return;
        }

        if (currentTopic.tips === 'sp_memo') {
            const setObj = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const pairsCount = currentLevel === 1 ? 4 : (currentLevel === 2 ? 6 : 8);
            const chosen = setObj.komplekts.slice(0, pairsCount);
            const deck = shuffleArray([...chosen, ...chosen]);

            document.getElementById('taskQuestion').innerText = `🃏 ATRODI VISUS ${pairsCount} VIENĀDOS PĀRUS!`;
            currentQuestionText = `Atrodi visus ${pairsCount} vienādos pārus!`;

            const grid = document.createElement('div');
            grid.style.cssText = 'display:grid; grid-template-columns:repeat(4, 1fr); gap:14px; width:100%; max-width:580px; margin:0 auto;';

            let flipped = [];
            let matched = 0;
            let lock = false;

            deck.forEach(sym => {
                const cardBtn = document.createElement('button');
                cardBtn.className = 'option-btn memo-card';
                cardBtn.style.cssText = 'min-width:0; width:100%; height:92px; font-size:2.4rem; padding:0; display:flex; align-items:center; justify-content:center; background:#DBEAFE !important; border-color:#3B82F6 !important;';
                cardBtn.innerText = '★';
                cardBtn.onclick = () => {
                    if (lock || cardBtn.dataset.open === '1') return;
                    cardBtn.dataset.open = '1';
                    cardBtn.style.background = '#FFFFFF !important';
                    cardBtn.style.fontSize = '3.2rem';
                    cardBtn.innerText = sym;
                    flipped.push({ btn: cardBtn, sym });

                    if (flipped.length === 2) {
                        lock = true;
                        const [a, b] = flipped;
                        if (a.sym === b.sym) {
                            matched++;
                            a.btn.classList.add('correct');
                            b.btn.classList.add('correct');
                            flipped = [];
                            lock = false;
                            if (matched === pairsCount) {
                                feedback.style.color = '#16A34A';
                                feedback.innerText = '🌟 MALACIS! Visi pāri atrasti!';
                                setTimeout(() => { currentTaskIndex++; loadTask(); }, 1500);
                            }
                        } else {
                            setTimeout(() => {
                                a.btn.dataset.open = '0';
                                b.btn.dataset.open = '0';
                                a.btn.style.background = '#DBEAFE !important';
                                b.btn.style.background = '#DBEAFE !important';
                                a.btn.style.fontSize = '2.4rem';
                                b.btn.style.fontSize = '2.4rem';
                                a.btn.innerText = '★';
                                b.btn.innerText = '★';
                                flipped = [];
                                lock = false;
                            }, 900);
                        }
                    }
                };
                grid.appendChild(cardBtn);
            });
            optionsRow.appendChild(grid);
            return;
        }
        if (currentTopic.tips === 'sp_pazudis') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = '👀 IEGAUMĒ ŠOS ATTĒLUS!';
            currentQuestionText = 'Iegaumē šos attēlus un nospied pogu Paslēpt vienu!';

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px; width:100%;';

            const showBox = document.createElement('div');
            showBox.className = 'no-big-emoji';
            showBox.style.cssText = 'display:flex; gap:20px; flex-wrap:wrap; justify-content:center; font-size:4.4rem; background:#FFFFFF; padding:18px 28px; border-radius:20px; border:3px solid #CBD5E1;';
            showBox.innerText = task.visi.join('  ');

            const hideBtn = document.createElement('button');
            hideBtn.className = 'btn-ui';
            hideBtn.style.cssText = 'background:#FEF08A; border-color:#EAB308; font-size:1.3rem; padding:14px 26px;';
            hideBtn.innerText = '🪄 Paslēpt vienu attēlu!';

            const ansRow = document.createElement('div');
            ansRow.style.cssText = 'display:none; gap:18px; flex-wrap:wrap; justify-content:center;';

            hideBtn.onclick = () => {
                const remaining = task.visi.filter(x => x !== task.pazudis);
                showBox.innerText = [...remaining, '❓'].join('  ');
                hideBtn.style.display = 'none';
                document.getElementById('taskQuestion').innerText = '🤔 KURŠ ATTĒLS PAZUDA?';
                currentQuestionText = 'Kurš attēls pazuda?';
                ansRow.style.display = 'flex';
            };

            shuffleArray(task.varianti).forEach(opt => {
                const b = document.createElement('button');
                b.className = 'option-btn no-big-emoji';
                b.style.cssText = 'min-width:110px; height:100px; font-size:3.6rem; justify-content:center;';
                b.innerText = opt;
                b.onclick = () => checkAnswer(b, opt, task.pazudis);
                ansRow.appendChild(b);
            });

            wrap.appendChild(showBox);
            wrap.appendChild(hideBtn);
            wrap.appendChild(ansRow);
            optionsRow.appendChild(wrap);
            return;
        }

        if (currentTopic.tips === 'sp_seciba') {
            const seqLen = currentLevel === 1 ? 2 : (currentLevel === 2 ? 3 : 4);
            document.getElementById('taskQuestion').innerText = `💡 SKATIES SECĪBU (${seqLen} krāsas) UN ATKĀRTO!`;
            currentQuestionText = 'Skaties krāsu secību un atkārto to!';

            const colors = [
                { id: 0, bg: '#EF4444' },
                { id: 1, bg: '#3B82F6' },
                { id: 2, bg: '#22C55E' },
                { id: 3, bg: '#EAB308' }
            ];
            const sequence = Array.from({ length: seqLen }, () => Math.floor(Math.random() * 4));
            let userStep = 0;
            let playing = true;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:16px;';

            const padGrid = document.createElement('div');
            padGrid.style.cssText = 'display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;';
            const pads = [];

            colors.forEach(c => {
                const p = document.createElement('button');
                p.style.cssText = `width:130px; height:110px; border-radius:22px; border:5px solid #1E293B; background:${c.bg}; opacity:0.55; cursor:pointer; transition:all 0.15s;`;
                p.onclick = () => {
                    if (playing) return;
                    p.style.opacity = '1';
                    p.style.transform = 'scale(1.08)';
                    setTimeout(() => { p.style.opacity = '0.55'; p.style.transform = 'scale(1)'; }, 250);

                    if (c.id === sequence[userStep]) {
                        userStep++;
                        if (userStep === sequence.length) {
                            playing = true;
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 IZCILI! Precīzi atcerējies!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                        }
                    } else {
                        feedback.style.color = '#DC2626';
                        feedback.innerText = '🤔 Pamēģini no sākuma!';
                        userStep = 0;
                        playSequence();
                    }
                };
                pads.push(p);
                padGrid.appendChild(p);
            });

            function playSequence() {
                playing = true;
                userStep = 0;
                sequence.forEach((colorId, idx) => {
                    setTimeout(() => {
                        pads[colorId].style.opacity = '1';
                        pads[colorId].style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            pads[colorId].style.opacity = '0.55';
                            pads[colorId].style.transform = 'scale(1)';
                            if (idx === sequence.length - 1) {
                                playing = false;
                                feedback.style.color = '#2563EB';
                                feedback.innerText = '👆 Tava kārta atkārtot!';
                            }
                        }, 550);
                    }, 700 + idx * 950);
                });
            }

            const replayBtn = document.createElement('button');
            replayBtn.className = 'btn-ui';
            replayBtn.style.fontSize = '1.1rem';
            replayBtn.innerText = '🔄 Parādīt vēlreiz';
            replayBtn.onclick = () => { if (!playing) playSequence(); };

            wrap.appendChild(padGrid);
            wrap.appendChild(replayBtn);
            optionsRow.appendChild(wrap);
            playSequence();
        }
    };
});
