if (typeof KRATUVE !== 'undefined') {
    KRATUVE.speles = {
        nosaukums: "Spēļu pasaule",
        temas: [
            {
                id: "labirintu_meistars",
                nosaukums: "Labirintu meistars",
                ikona: "🧭",
                apraksts: "Atrodi ceļu cauri labirintam līdz mērķim! (30 varianti)",
                tips: "game_labirints",
                uzdevumi: [
                    // 1. LĪMENIS (4x4 režģis, 0=taka, 1=siena, 2=starts, 3=mērķis)
                    { limenis: 1, varonis: "🐕", merkis: "🦴", karte: [[2,0,1,1],[1,0,0,1],[1,1,0,0],[1,1,1,3]] },
                    { limenis: 1, varonis: "🐇", merkis: "🥕", karte: [[2,0,0,1],[1,1,0,1],[1,0,0,1],[1,0,3,1]] },
                    { limenis: 1, varonis: "🐈", merkis: "🐟", karte: [[1,2,0,1],[1,1,0,0],[1,0,0,1],[1,3,1,1]] },
                    { limenis: 1, varonis: "🐝", merkis: "🌸", karte: [[2,1,1,1],[0,0,0,1],[1,1,0,0],[1,1,1,3]] },
                    { limenis: 1, varonis: "🚗", merkis: "🏠", karte: [[1,1,2,0],[1,0,0,1],[1,0,1,1],[3,0,1,1]] },
                    // 2. LĪMENIS (5x5 režģis)
                    { limenis: 2, varonis: "🐻", merkis: "🍯", karte: [[2,0,1,1,1],[1,0,0,0,1],[1,1,1,0,1],[1,0,0,0,1],[1,0,1,1,3]] },
                    { limenis: 2, varonis: "🐸", merkis: "🌿", karte: [[2,0,0,0,1],[1,1,1,0,1],[1,0,0,0,1],[1,0,1,1,1],[1,0,0,0,3]] },
                    { limenis: 2, varonis: "🚀", merkis: "🌙", karte: [[1,2,0,0,1],[1,1,1,0,1],[0,0,0,0,1],[0,1,1,1,1],[0,0,0,0,3]] },
                    { limenis: 2, varonis: "🐿️", merkis: "🌰", karte: [[2,0,1,0,0],[1,0,1,0,1],[1,0,0,0,1],[1,1,1,0,1],[1,1,1,0,3]] },
                    { limenis: 2, varonis: "⛵", merkis: "🏝️", karte: [[2,1,0,0,0],[0,1,0,1,0],[0,0,0,1,0],[1,1,1,1,0],[1,1,1,1,3]] },
                    // 3. LĪMENIS (6x6 režģis)
                    { limenis: 3, varonis: "🦔", merkis: "🍎", karte: [[2,0,0,1,1,1],[1,1,0,0,0,1],[1,0,0,1,0,1],[1,0,1,1,0,1],[1,0,0,0,0,1],[1,1,1,1,0,3]] },
                    { limenis: 3, varonis: "🚂", merkis: "🚉", karte: [[2,0,1,0,0,0],[1,0,1,0,1,0],[1,0,0,0,1,0],[1,1,1,1,1,0],[1,0,0,0,0,0],[1,0,1,1,1,3]] },
                    { limenis: 3, varonis: "🐧", merkis: "❄️", karte: [[2,0,0,0,1,1],[1,1,1,0,0,1],[1,0,0,0,1,1],[1,0,1,1,1,1],[1,0,0,0,0,0],[1,1,1,1,1,3]] },
                    { limenis: 3, varonis: "🦉", merkis: "🌲", karte: [[1,2,0,1,0,0],[1,1,0,1,0,1],[1,0,0,0,0,1],[1,0,1,1,1,1],[1,0,0,0,0,1],[1,1,1,1,0,3]] },
                    { limenis: 3, varonis: "🦋", merkis: "🌻", karte: [[2,0,1,1,1,1],[1,0,0,0,0,1],[1,1,1,1,0,1],[1,0,0,0,0,1],[1,0,1,1,1,1],[1,0,0,0,0,3]] }
                ]
            },
            {
                id: "stastu_secibas",
                nosaukums: "Attēlu stāstu secības",
                ikona: "📖",
                apraksts: "Saliec notikumus pareizā secībā: kas notika vispirms un kas pēc tam! (30 varianti)",
                tips: "game_seciba",
                uzdevumi: [
                    // 1. LĪMENIS (3 soļi, 10 stāsti)
                    { limenis: 1, virsraksts: "Kā izaug puķe?", soli: ["🌱","🌿","🌸"] },
                    { limenis: 1, virsraksts: "Kā izaug ābols?", soli: ["🌸","🍏","🍎"] },
                    { limenis: 1, virsraksts: "Cālīša dzimšana", soli: ["🥚","🐣","🐓"] },
                    { limenis: 1, virsraksts: "No rīta līdz vakaram", soli: ["🌅","☀️","🌙"] },
                    { limenis: 1, virsraksts: "Tauriņa pārvērtības", soli: ["🐛","茧","🦋"] },
                    { limenis: 1, virsraksts: "Saldējuma ēšana", soli: ["🍦","😋","🪵"] },
                    { limenis: 1, virsraksts: "Sniegavīra celšana", soli: ["❄️","⛄","☀️"] },
                    { limenis: 1, virsraksts: "Mājas būvēšana", soli: ["🧱","🏗️","🏠"] },
                    { limenis: 1, virsraksts: "Kāpurķēde -> Taurenis", soli: ["🥚","🐛","🦋"] },
                    { limenis: 1, virsraksts: "Zobu tīrīšana", soli: ["🪥","🫧","😁"] },
                    // 2. LĪMENIS (4 soļi, 10 stāsti)
                    { limenis: 2, virsraksts: "Dārza darbi", soli: ["🌰","🌱","💧","🌻"] },
                    { limenis: 2, virsraksts: "Kūkas cepšana", soli: ["🥚","🥣","🔥","🎂"] },
                    { limenis: 2, virsraksts: "Skolas rīts", soli: ["⏰","🪥","🎒","🏫"] },
                    { limenis: 2, virsraksts: "Gadalaiki", soli: ["🌸","☀️","🍂","❄️"] },
                    { limenis: 2, virsraksts: "Laikapstākļi", soli: ["☀️","☁️","🌧️","🌈"] },
                    { limenis: 2, virsraksts: "Zīmēšana", soli: ["📄","✏️","🖍️","🖼️"] },
                    { limenis: 2, virsraksts: "Vēstules sūtīšana", soli: ["✍️","✉️","📮","🚚"] },
                    { limenis: 2, virsraksts: "Ceļojums ar lidmašīnu", soli: ["🧳","🚕","🛫","🏝️"] },
                    { limenis: 2, virsraksts: "Koka mūžs", soli: ["🌰","🌱","🌳","🍂"] },
                    { limenis: 2, virsraksts: "Mazgāšanās", soli: ["👕","🛁","🧼","🧖"] },
                    // 3. LĪMENIS (5 soļi, 10 stāsti)
                    { limenis: 3, virsraksts: "No grauda līdz maizei", soli: ["🌾","🚜","🏭","👩‍🍳","🍞"] },
                    { limenis: 3, virsraksts: "Diena no rīta līdz naktij", soli: ["⏰","🥣","🏫","⚽","🛌"] },
                    { limenis: 3, virsraksts: "Dzimšanas dienas ballīte", soli: ["✉️","🎈","🎂","🎁","🥳"] },
                    { limenis: 3, virsraksts: "Ziemas prieki", soli: ["❄️","🧥","🛷","⛄","☕"] },
                    { limenis: 3, virsraksts: "Pavasara dārzs", soli: ["⛏️","🌰","💧","🌱","🌷"] },
                    { limenis: 3, virsraksts: "Ceļš uz skolu", soli: ["🛌","🪥","👕","🎒","🏫"] },
                    { limenis: 3, virsraksts: "Vasaras diena pie jūras", soli: ["☀️","🧴","🏊","🍦","🌅"] },
                    { limenis: 3, virsraksts: "Pica vakariņās", soli: ["🥣","🍅","🧀","🔥","🍕"] },
                    { limenis: 3, virsraksts: "Putna ģimene", soli: ["🪺","🥚","🐣","🐤","🐦"] },
                    { limenis: 3, virsraksts: "Mākslinieka darbs", soli: ["🖼️","✏️","🎨","🖌️","👏"] }
                ]
            },
            {
                id: "sakarto_pec_lieluma",
                nosaukums: "Sakārto pēc lieluma",
                ikona: "📏",
                apraksts: "Saliec dzīvniekus un priekšmetus no mazākā līdz lielākajam! (30 varianti)",
                tips: "game_lielums",
                uzdevumi: [
                    // 1. LĪMENIS (3 vienumi, 10 varianti)
                    { limenis: 1, virziens: "mazakais", virkne: ["🐜","🐈","🐘"] },
                    { limenis: 1, virziens: "mazakais", virkne: ["🍓","🍎","🍉"] },
                    { limenis: 1, virziens: "mazakais", virkne: ["🚲","🚗","🚌"] },
                    { limenis: 1, virziens: "mazakais", virkne: ["🐭","🐕","🐻"] },
                    { limenis: 1, virziens: "mazakais", virkne: ["🌱","🌸","🌲"] },
                    { limenis: 1, virziens: "lielakais", virkne: ["🐋","🐬","🐟"] },
                    { limenis: 1, virziens: "lielakais", virkne: ["🏠","⛺","🍄"] },
                    { limenis: 1, virziens: "lielakais", virkne: ["✈️","🚁","🐦"] },
                    { limenis: 1, virziens: "lielakais", virkne: ["🎂","🧁","🍬"] },
                    { limenis: 1, virziens: "lielakais", virkne: ["☀️","🌍","🌙"] },
                    // 2. LĪMENIS (4 vienumi, 10 varianti)
                    { limenis: 2, virziens: "mazakais", virkne: ["🐜","🐭","🐕","🐘"] },
                    { limenis: 2, virziens: "mazakais", virkne: ["🍒","🍓","🍎","🍉"] },
                    { limenis: 2, virziens: "mazakais", virkne: ["🛴","🚲","🚗","🚌"] },
                    { limenis: 2, virziens: "mazakais", virkne: ["🐝","🐤","🐓","🦒"] },
                    { limenis: 2, virziens: "mazakais", virkne: ["🌰","🌱","🌿","🌳"] },
                    { limenis: 2, virziens: "lielakais", virkne: ["🦕","🐎","🐇","🐞"] },
                    { limenis: 2, virziens: "lielakais", virkne: ["🚢","⛵","🛶","🦆"] },
                    { limenis: 2, virziens: "lielakais", virkne: ["🏰","🏠","⛺","🪺"] },
                    { limenis: 2, virziens: "lielakais", virkne: ["🎃","🍍","🍊","🍇"] },
                    { limenis: 2, virziens: "lielakais", virkne: ["🚂","🚛","🚕","🛹"] },
                    // 3. LĪMENIS (5 vienumi, 10 varianti)
                    { limenis: 3, virziens: "mazakais", virkne: ["🐜","🐭","🐇","🐺","🐘"] },
                    { limenis: 3, virziens: "mazakais", virkne: ["🫐","🍒","🍎","🍍","🍉"] },
                    { limenis: 3, virziens: "mazakais", virkne: ["🛹","🚲","🚗","🚌","🚂"] },
                    { limenis: 3, virziens: "mazakais", virkne: ["🦐","🐟","🐧","🐬","🐋"] },
                    { limenis: 3, virziens: "mazakais", virkne: ["💧","🥛","🪣","🏊","🌊"] },
                    { limenis: 3, virziens: "lielakais", virkne: ["🦕","🦒","🐻","🐈","🐭"] },
                    { limenis: 3, virziens: "lielakais", virkne: ["🚀","✈️","🚁","🎈","🦋"] },
                    { limenis: 3, virziens: "lielakais", virkne: ["🏔️","🏰","🏠","⛺","🍄"] },
                    { limenis: 3, virziens: "lielakais", virkne: ["🌳","🌲","🌻","🌷","🌱"] },
                    { limenis: 3, virziens: "lielakais", virkne: ["🎂","🥧","🧁","🍪","🍬"] }
                ]
            },
            {
                id: "kam_pieder",
                nosaukums: "Kam pieder? (Savieno pārī)",
                ikona: "🏠",
                apraksts: "Savieno dzīvnieku ar mājvietu vai priekšmetu ar tā vietu! (30 varianti)",
                tips: "game_pieder",
                uzdevumi: [
                    // 1. LĪMENIS (3 pāri, 10 varianti)
                    { limenis: 1, pari: [["🐕","🦴"],["🐈","🐟"],["🐇","🥕"]] },
                    { limenis: 1, pari: [["🐝","🍯"],["🐻","🌲"],["🐟","🌊"]] },
                    { limenis: 1, pari: [["🐦","🪺"],["🐭","🧀"],["🐒","🍌"]] },
                    { limenis: 1, pari: [["🚗","🛣️"],["🚂","🛤️"],["✈️","☁️"]] },
                    { limenis: 1, pari: [["✏️","📓"],["🎨","🖌️"],["🔑","🔒"]] },
                    { limenis: 1, pari: [["🌧️","☂️"],["❄️","🧤"],["☀️","🕶️"]] },
                    { limenis: 1, pari: [["🦷","🪥"],["👣","👟"],["🛌","🌙"]] },
                    { limenis: 1, pari: [["🐄","🥛"],["🐓","🥚"],["🐑","🧶"]] },
                    { limenis: 1, pari: [["🌱","💧"],["🔥","🚒"],["🤒","🩺"]] },
                    { limenis: 1, pari: [["⚽","🥅"],["🎸","🎵"],["🎂","🕯️"]] },
                    // 2. LĪMENIS (4 pāri, 10 varianti)
                    { limenis: 2, pari: [["🐕","🦴"],["🐈","🐟"],["🐇","🥕"],["🐭","🧀"]] },
                    { limenis: 2, pari: [["🐝","🌸"],["🐦","🪺"],["🐟","🌊"],["🐸","🌿"]] },
                    { limenis: 2, pari: [["🚗","🛣️"],["🚂","🛤️"],["✈️","☁️"],["🚢","⚓"]] },
                    { limenis: 2, pari: [["✏️","📓"],["🎨","🖌️"],["✂️","📄"],["🎒","🏫"]] },
                    { limenis: 2, pari: [["🌧️","☂️"],["❄️","🛷"],["☀️","🏖️"],["🍂","🍁"]] },
                    { limenis: 2, pari: [["🐄","🥛"],["🐓","🥚"],["🐑","🧶"],["🐝","🍯"]] },
                    { limenis: 2, pari: [["🦷","🪥"],["🧼","🛁"],["💇","🪮"],["🛌","🧸"]] },
                    { limenis: 2, pari: [["👨‍🚒","🚒"],["👮","🚓"],["👩‍⚕️","🏥"],["👨‍🍳","🍳"]] },
                    { limenis: 2, pari: [["👑","🏰"],["🚀","🌙"],["👻","🎃"],["🎅","🎄"]] },
                    { limenis: 2, pari: [["🍎","🌳"],["🥕","🐇"],["🌰","🐿️"],["🍌","🐒"]] },
                    // 3. LĪMENIS (5 pāri, 10 varianti)
                    { limenis: 3, pari: [["🐕","🦴"],["🐈","🐟"],["🐇","🥕"],["🐭","🧀"],["🐒","🍌"]] },
                    { limenis: 3, pari: [["🐝","🍯"],["🐦","🪺"],["🐟","🌊"],["🐸","🌿"],["🐻","🌲"]] },
                    { limenis: 3, pari: [["🚗","🛣️"],["🚂","🛤️"],["✈️","☁️"],["🚢","⚓"],["🚲","⛑️"]] },
                    { limenis: 3, pari: [["✏️","📓"],["🎨","🖌️"],["✂️","📄"],["🎒","🏫"],["📖","👓"]] },
                    { limenis: 3, pari: [["🌧️","☂️"],["❄️","🧤"],["☀️","🕶️"],["🌬️","🪁"],["⚡","⛈️"]] },
                    { limenis: 3, pari: [["👨‍🚒","🚒"],["👮","🚓"],["👩‍⚕️","🏥"],["👨‍🍳","🍳"],["👩‍🏫","🏫"]] },
                    { limenis: 3, pari: [["👑","🏰"],["🚀","🌙"],["🧭","🗺️"],["🔑","🔒"],["🕰️","⏰"]] },
                    { limenis: 3, pari: [["🐄","🥛"],["🐓","🥚"],["🐑","🧶"],["🐖","🐽"],["🐎","🐴"]] },
                    { limenis: 3, pari: [["⚽","🥅"],["🏀","⛹️"],["🎾","🎾"],["🏊","🏊‍♂️"],["⛷️","🏔️"]] },
                    { limenis: 3, pari: [["🌱","💧"],["🔥","🧯"],["💡","🔌"],["📷","🖼️"],["🎁","🎀"]] }
                ]
            }
        ]
    };
}
window.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('mainMenu');
    if (menu && !document.getElementById('cardSpeles')) {
        const card = menu.firstElementChild.cloneNode(true);
        card.id = 'cardSpeles';
        card.style.borderColor = '#10B981';
        card.style.backgroundColor = '#ECFDF5';
        const divs = card.querySelectorAll('div');
        if (divs[0]) divs[0].innerText = '🎮';
        if (divs[1]) {
            divs[1].innerHTML = '<div style="font-size:1.55rem; font-weight:800; margin-bottom:4px;">Spēļu pasaule</div><div style="font-size:1rem; font-weight:400; color:#475569;">Labirinti, stāstu secības, lielumi, atšķirības un pāri</div>';
        }
        card.onclick = () => openSubject('speles');
        const commCard = menu.querySelector('a[href="runa_ar_mani.html"]');
        if (commCard) menu.insertBefore(card, commCard);
        else menu.appendChild(card);
    }

    const prevLoad = window.loadTask;
    window.loadTask = function() {
        const gameTypes = ['game_labirints', 'game_seciba', 'game_lielums', 'game_pieder'];
        if (!currentTopic || !gameTypes.includes(currentTopic.tips)) {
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

        // 1. LABIRINTU MEISTARS
        if (currentTopic.tips === 'game_labirints') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            const rows = task.karte.length;
            const cols = task.karte[0].length;

            let pos = { r: 0, c: 0 };
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    if (task.karte[r][c] === 2) pos = { r, c };
                }
            }

            document.getElementById('taskQuestion').innerText = `🧭 PALĪDZI ${task.varonis} NOKĻŪT LĪDZ ${task.merkis}!`;
            currentQuestionText = 'Atrodi ceļu cauri labirintam līdz mērķim! Spied uz blakus takas vai bultiņām!';

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; gap:24px; align-items:center; flex-wrap:wrap; justify-content:center;';

            const cellSize = currentLevel === 1 ? 68 : (currentLevel === 2 ? 56 : 48);
            const grid = document.createElement('div');
            grid.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, ${cellSize}px); gap:4px; background:#334155; padding:10px; border-radius:18px;`;

            function tryMove(nr, nc) {
                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) return;
                if (task.karte[nr][nc] === 1) return;
                pos = { r: nr, c: nc };
                renderMaze();
                if (task.karte[nr][nc] === 3) {
                    feedback.style.color = '#16A34A';
                    feedback.innerText = '🌟 MALACIS! Mērķis sasniegts!';
                    setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                }
            }

            function renderMaze() {
                grid.innerHTML = '';
                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        const val = task.karte[r][c];
                        const cell = document.createElement('button');
                        cell.className = 'no-big-emoji';
                        const isWall = val === 1;
                        const isPlayer = pos.r === r && pos.c === c;
                        const isGoal = val === 3;
                        cell.style.cssText = `width:${cellSize}px; height:${cellSize}px; border:none; border-radius:10px; font-size:${cellSize * 0.55}px; display:flex; align-items:center; justify-content:center; cursor:${isWall ? 'default' : 'pointer'}; background:${isWall ? '#475569' : (isGoal ? '#FEF08A' : '#F8FAFC')};`;
                        cell.innerText = isPlayer ? task.varonis : (isGoal ? task.merkis : '');
                        cell.onclick = () => {
                            if (Math.abs(pos.r - r) + Math.abs(pos.c - c) === 1) tryMove(r, c);
                        };
                        grid.appendChild(cell);
                    }
                }
            }
            renderMaze();

            const pad = document.createElement('div');
            pad.style.cssText = 'display:grid; grid-template-columns:repeat(3, 56px); gap:6px;';
            const dirs = [
                { t: '', dr: 0, dc: 0 }, { t: '⬆️', dr: -1, dc: 0 }, { t: '', dr: 0, dc: 0 },
                { t: '⬅️', dr: 0, dc: -1 }, { t: '⬇️', dr: 1, dc: 0 }, { t: '➡️', dr: 0, dc: 1 }
            ];
            dirs.forEach(d => {
                if (!d.t) { pad.appendChild(document.createElement('div')); return; }
                const b = document.createElement('button');
                b.className = 'btn-ui no-big-emoji';
                b.style.cssText = 'width:56px; height:56px; font-size:1.6rem; padding:0; justify-content:center;';
                b.innerText = d.t;
                b.onclick = () => tryMove(pos.r + d.dr, pos.c + d.dc);
                pad.appendChild(b);
            });

            wrap.appendChild(grid);
            wrap.appendChild(pad);
            optionsRow.appendChild(wrap);
            return;
        }
        // 2. ATTĒLU STĀSTU SECĪBAS
        if (currentTopic.tips === 'game_seciba') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = `📖 SALIEC STĀSTU PAREIZĀ SECĪBĀ: ${task.virsraksts}`;
            currentQuestionText = `Saliec stāstu pareizā secībā: ${task.virsraksts}. Spied uz attēliem no pirmā līdz pēdējam!`;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px;';

            const slotsRow = document.createElement('div');
            slotsRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center;';
            const slots = task.soli.map((_, i) => {
                const s = document.createElement('div');
                s.className = 'no-big-emoji';
                s.style.cssText = 'width:86px; height:86px; background:#F1F5F9; border:3px dashed #64748B; border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:2.8rem; font-weight:800; color:#94A3B8;';
                s.innerText = i + 1;
                slotsRow.appendChild(s);
                return s;
            });

            let step = 0;
            const choicesRow = document.createElement('div');
            choicesRow.style.cssText = 'display:flex; gap:14px; flex-wrap:wrap; justify-content:center;';

            shuffleArray([...task.soli]).forEach(sym => {
                const btn = document.createElement('button');
                btn.className = 'option-btn no-big-emoji';
                btn.style.cssText = 'min-width:96px; height:96px; font-size:3.4rem; padding:0; display:flex; align-items:center; justify-content:center;';
                btn.innerText = sym;
                btn.onclick = () => {
                    if (btn.disabled) return;
                    if (sym === task.soli[step]) {
                        slots[step].innerText = sym;
                        slots[step].style.background = '#DCFCE7';
                        slots[step].style.border = '3px solid #16A34A';
                        btn.disabled = true;
                        btn.style.opacity = '0.35';
                        step++;
                        if (step === task.soli.length) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 BRĪNIŠĶĪGI! Stāsts salikts pareizā secībā!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1400);
                        }
                    } else {
                        btn.classList.add('wrong');
                        feedback.style.color = '#DC2626';
                        feedback.innerText = '🤔 Padomā — kas notika vispirms?';
                        setTimeout(() => btn.classList.remove('wrong'), 650);
                    }
                };
                choicesRow.appendChild(btn);
            });

            wrap.appendChild(slotsRow);
            wrap.appendChild(choicesRow);
            optionsRow.appendChild(wrap);
            return;
        }

        // 3. SAKĀRTO PĒC LIELUMA
        if (currentTopic.tips === 'game_lielums') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            const isSmallFirst = task.virziens === 'mazakais';
            document.getElementById('taskQuestion').innerText = isSmallFirst
                ? '📏 SAKĀRTO NO MAZĀKĀ LĪDZ LIELĀKAJAM!'
                : '📏 SAKĀRTO NO LIELĀKĀ LĪDZ MAZĀKAJAM!';
            currentQuestionText = document.getElementById('taskQuestion').innerText;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px;';

            const slotsRow = document.createElement('div');
            slotsRow.style.cssText = 'display:flex; gap:12px; flex-wrap:wrap; justify-content:center; align-items:flex-end;';
            const slots = task.virkne.map((_, i) => {
                const s = document.createElement('div');
                s.className = 'no-big-emoji';
                s.style.cssText = 'width:84px; height:84px; background:#F1F5F9; border:3px dashed #64748B; border-radius:18px; display:flex; align-items:center; justify-content:center; font-size:2.8rem; font-weight:800; color:#94A3B8;';
                s.innerText = i + 1;
                slotsRow.appendChild(s);
                return s;
            });

            let step = 0;
            const choicesRow = document.createElement('div');
            choicesRow.style.cssText = 'display:flex; gap:14px; flex-wrap:wrap; justify-content:center;';

            shuffleArray([...task.virkne]).forEach(sym => {
                const btn = document.createElement('button');
                btn.className = 'option-btn no-big-emoji';
                btn.style.cssText = 'min-width:92px; height:92px; font-size:3.2rem; padding:0; display:flex; align-items:center; justify-content:center;';
                btn.innerText = sym;
                btn.onclick = () => {
                    if (btn.disabled) return;
                    if (sym === task.virkne[step]) {
                        slots[step].innerText = sym;
                        slots[step].style.background = '#DCFCE7';
                        slots[step].style.border = '3px solid #16A34A';
                        btn.disabled = true;
                        btn.style.opacity = '0.35';
                        step++;
                        if (step === task.virkne.length) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 IZCILI! Precīzi sakārtots pēc lieluma!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1400);
                        }
                    } else {
                        btn.classList.add('wrong');
                        feedback.style.color = '#DC2626';
                        feedback.innerText = isSmallFirst ? '🤔 Meklē vismazāko no palikušajiem!' : '🤔 Meklē vislielāko no palikušajiem!';
                        setTimeout(() => btn.classList.remove('wrong'), 650);
                    }
                };
                choicesRow.appendChild(btn);
            });

            wrap.appendChild(slotsRow);
            wrap.appendChild(choicesRow);
            optionsRow.appendChild(wrap);
            return;
        }
               // 4. KAM PIEDER? (SAVIENO PĀRĪ)
        if (currentTopic.tips === 'game_pieder') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = '🏠 SAVIENO PĀRĪ!';
            currentQuestionText = 'Savieno pārī!';

            const board = document.createElement('div');
            board.style.cssText = 'display:flex; gap:48px; justify-content:center; align-items:center;';

            const leftCol = document.createElement('div');
            leftCol.style.cssText = 'display:flex; flex-direction:column; gap:10px;';
            const rightCol = document.createElement('div');
            rightCol.style.cssText = 'display:flex; flex-direction:column; gap:10px;';

            let selLeft = null;
            let matched = 0;

            task.pari.forEach((pair, idx) => {
                const lb = document.createElement('button');
                lb.className = 'option-btn no-big-emoji';
                lb.style.cssText = 'min-width:96px; height:76px; font-size:2.8rem; padding:0; display:flex; align-items:center; justify-content:center; transition:all 0.15s;';
                lb.innerText = pair[0];
                lb.onclick = () => {
                    if (lb.classList.contains('correct')) return;
                    leftCol.querySelectorAll('button').forEach(b => {
                        if (!b.classList.contains('correct')) {
                            b.style.removeProperty('background-color');
                            b.style.removeProperty('border-color');
                            b.style.transform = '';
                        }
                    });
                    selLeft = { btn: lb, idx };
                    lb.style.setProperty('background-color', '#DBEAFE', 'important');
                    lb.style.setProperty('border-color', '#2563EB', 'important');
                    lb.style.transform = 'scale(1.06)';
                };
                leftCol.appendChild(lb);
            });

            shuffleArray(task.pari.map((p, idx) => ({ sym: p[1], idx }))).forEach(item => {
                const rb = document.createElement('button');
                rb.className = 'option-btn no-big-emoji';
                rb.style.cssText = 'min-width:96px; height:76px; font-size:2.8rem; padding:0; display:flex; align-items:center; justify-content:center; transition:all 0.15s;';
                rb.innerText = item.sym;
                rb.onclick = () => {
                    if (!selLeft || rb.classList.contains('correct')) return;
                    if (selLeft.idx === item.idx) {
                        selLeft.btn.style.removeProperty('background-color');
                        selLeft.btn.style.removeProperty('border-color');
                        selLeft.btn.style.transform = '';
                        selLeft.btn.classList.add('correct');
                        rb.classList.add('correct');
                        selLeft = null;
                        matched++;
                        if (matched === task.pari.length) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 MALACIS! Visi pāri savienoti!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                        }
                    } else {
                        rb.classList.add('wrong');
                        setTimeout(() => rb.classList.remove('wrong'), 600);
                    }
                };
                rightCol.appendChild(rb);
            });

            board.appendChild(leftCol);
            board.appendChild(rightCol);
            optionsRow.appendChild(board);
        }
    };
});

