if (typeof KRATUVE !== 'undefined' && KRATUVE.maksla) {
    KRATUVE.maksla.temas.push(
        {
            id: "spogulattels",
            nosaukums: "Spoguļattēls",
            ikona: "🪞",
            apraksts: "Atrodi, kurš attēls ir pareizs spoguļattēls! (30 varianti)",
            tips: "art_spogulis",
            uzdevumi: [
                { limenis: 1, kreisa: ["🔴","⬜","🔴","🔵"], pareiza: ["⬜","🔴","🔵","🔴"], jauc: [["🔴","⬜","🔴","🔵"]] },
                { limenis: 1, kreisa: ["🟡","🟢","⬜","🟡"], pareiza: ["🟢","🟡","🟡","⬜"], jauc: [["🟡","🟢","⬜","🟡"]] },
                { limenis: 1, kreisa: ["🔵","🔵","🔴","⬜"], pareiza: ["🔵","🔵","⬜","🔴"], jauc: [["⬜","🔴","🔵","🔵"]] },
                { limenis: 1, kreisa: ["🟢","⬜","🟡","🟢"], pareiza: ["⬜","🟢","🟢","🟡"], jauc: [["🟢","🟡","⬜","🟢"]] },
                { limenis: 1, kreisa: ["🔴","🟡","⬜","🔵"], pareiza: ["🟡","🔴","🔵","⬜"], jauc: [["🔴","🟡","⬜","🔵"]] },
                { limenis: 1, kreisa: ["⬜","🔵","🟢","🔴"], pareiza: ["🔵","⬜","🔴","🟢"], jauc: [["🟢","🔴","⬜","🔵"]] },
                { limenis: 1, kreisa: ["🟡","🔴","🔵","⬜"], pareiza: ["🔴","🟡","⬜","🔵"], jauc: [["🟡","🔴","🔵","⬜"]] },
                { limenis: 1, kreisa: ["🔵","⬜","🔴","🟡"], pareiza: ["⬜","🔵","🟡","🔴"], jauc: [["🔵","⬜","🔴","🟡"]] },
                { limenis: 1, kreisa: ["🟢","🔴","⬜","🟢"], pareiza: ["🔴","🟢","🟢","⬜"], jauc: [["🟢","🔴","⬜","🟢"]] },
                { limenis: 1, kreisa: ["🔴","🔵","🟡","⬜"], pareiza: ["🔵","🔴","⬜","🟡"], jauc: [["🔴","🔵","🟡","⬜"]] },
                { limenis: 2, kreisa: ["🔴","🔵","🟡","🟢"], pareiza: ["🔵","🔴","🟢","🟡"], jauc: [["🔴","🔵","🟡","🟢"],["🟢","🟡","🔵","🔴"]] },
                { limenis: 2, kreisa: ["🟡","⬜","🔴","🔵"], pareiza: ["⬜","🟡","🔵","🔴"], jauc: [["🟡","⬜","🔴","🔵"],["🔵","🔴","🟡","⬜"]] },
                { limenis: 2, kreisa: ["🟢","🔵","⬜","🔴"], pareiza: ["🔵","🟢","🔴","⬜"], jauc: [["🟢","🔵","⬜","🔴"],["🔴","⬜","🟢","🔵"]] },
                { limenis: 2, kreisa: ["🔴","🔴","🟡","🔵"], pareiza: ["🔴","🔴","🔵","🟡"], jauc: [["🟡","🔵","🔴","🔴"],["🔴","🟡","🔵","🔴"]] },
                { limenis: 2, kreisa: ["🔵","🟢","🟡","⬜"], pareiza: ["🟢","🔵","⬜","🟡"], jauc: [["🔵","🟢","🟡","⬜"],["⬜","🟡","🔵","🟢"]] },
                { limenis: 2, kreisa: ["🟡","🔴","🟢","🔵"], pareiza: ["🔴","🟡","🔵","🟢"], jauc: [["🟡","🔴","🟢","🔵"],["🔵","🟢","🔴","🟡"]] },
                { limenis: 2, kreisa: ["⬜","🔴","🔵","🟢"], pareiza: ["🔴","⬜","🟢","🔵"], jauc: [["⬜","🔴","🔵","🟢"],["🟢","🔵","⬜","🔴"]] },
                { limenis: 2, kreisa: ["🟢","🟡","🔴","⬜"], pareiza: ["🟡","🟢","⬜","🔴"], jauc: [["🟢","🟡","🔴","⬜"],["🔴","⬜","🟢","🟡"]] },
                { limenis: 2, kreisa: ["🔵","🟡","🔴","🟢"], pareiza: ["🟡","🔵","🟢","🔴"], jauc: [["🔵","🟡","🔴","🟢"],["🟢","🔴","🔵","🟡"]] },
                { limenis: 2, kreisa: ["🔴","🟢","🔵","🟡"], pareiza: ["🟢","🔴","🟡","🔵"], jauc: [["🔴","🟢","🔵","🟡"],["🟡","🔵","🔴","🟢"]] },
                { limenis: 3, kreisa: ["🔴","🔵","🟡","🟢"], pareiza: ["🔵","🔴","🟢","🟡"], jauc: [["🔴","🔵","🟡","🟢"],["🟢","🟡","🔵","🔴"],["🟡","🟢","🔴","🔵"]] },
                { limenis: 3, kreisa: ["🟡","🟢","🔴","🔵"], pareiza: ["🟢","🟡","🔵","🔴"], jauc: [["🟡","🟢","🔴","🔵"],["🔵","🔴","🟡","🟢"],["🔴","🔵","🟢","🟡"]] },
                { limenis: 3, kreisa: ["🔵","🔴","🟢","🟡"], pareiza: ["🔴","🔵","🟡","🟢"], jauc: [["🔵","🔴","🟢","🟡"],["🟡","🟢","🔵","🔴"],["🟢","🟡","🔴","🔵"]] },
                { limenis: 3, kreisa: ["🟢","🟡","🔵","🔴"], pareiza: ["🟡","🟢","🔴","🔵"], jauc: [["🟢","🟡","🔵","🔴"],["🔴","🔵","🟢","🟡"],["🔵","🔴","🟡","🟢"]] },
                { limenis: 3, kreisa: ["🔴","🟡","🟢","🔵"], pareiza: ["🟡","🔴","🔵","🟢"], jauc: [["🔴","🟡","🟢","🔵"],["🔵","🟢","🔴","🟡"],["🟢","🔵","🟡","🔴"]] },
                { limenis: 3, kreisa: ["🔵","🟢","🔴","🟡"], pareiza: ["🟢","🔵","🟡","🔴"], jauc: [["🔵","🟢","🔴","🟡"],["🟡","🔴","🔵","🟢"],["🔴","🟡","🟢","🔵"]] },
                { limenis: 3, kreisa: ["🟡","🔵","🔴","🟢"], pareiza: ["🔵","🟡","🟢","🔴"], jauc: [["🟡","🔵","🔴","🟢"],["🟢","🔴","🟡","🔵"],["🔴","🟢","🔵","🟡"]] },
                { limenis: 3, kreisa: ["🟢","🔴","🟡","🔵"], pareiza: ["🔴","🟢","🔵","🟡"], jauc: [["🟢","🔴","🟡","🔵"],["🔵","🟡","🟢","🔴"],["🟡","🔵","🔴","🟢"]] },
                { limenis: 3, kreisa: ["🔴","🟢","🔵","🟡"], pareiza: ["🟢","🔴","🟡","🔵"], jauc: [["🔴","🟢","🔵","🟡"],["🟡","🔵","🔴","🟢"],["🔵","🟡","🟢","🔴"]] },
                { limenis: 3, kreisa: ["🔵","🟡","🟢","🔴"], pareiza: ["🟡","🔵","🔴","🟢"], jauc: [["🔵","🟡","🟢","🔴"],["🔴","🟢","🔵","🟡"],["🟢","🔴","🟡","🔵"]] }
            ]
        },
        {
            id: "krasu_detektivs",
            nosaukums: "Krāsu detektīvs",
            ikona: "🔎",
            apraksts: "Atrodi un nospied visus prasītās krāsas priekšmetus! (30 varianti)",
            tips: "art_krasu_detektivs",
            uzdevumi: [
                { limenis: 1, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍎","🚗"], jauc: ["🍌","🐸","☀️","🌊"] },
                { limenis: 1, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🍌","☀️"], jauc: ["🍎","🦋","🌲","🚗"] },
                { limenis: 1, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🐸","🌲"], jauc: ["🍓","🍋","🐳","🎈"] },
                { limenis: 1, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["🐳","🌊"], jauc: ["🍎","🍌","🐸","🔥"] },
                { limenis: 1, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍓","🎈"], jauc: ["🍋","🌿","🐟","☀️"] },
                { limenis: 1, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🍋","⭐"], jauc: ["🍒","🌲","🐳","🚗"] },
                { limenis: 1, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🌿","🐊"], jauc: ["🍅","🍌","🌊","🎈"] },
                { limenis: 1, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["🐟","👖"], jauc: ["🍎","☀️","🐸","🍓"] },
                { limenis: 1, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍅","🍒"], jauc: ["🍌","🌲","🐳","⭐"] },
                { limenis: 1, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🐤","🧀"], jauc: ["🚗","🐸","🌊","🎈"] },
                { limenis: 2, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍎","🚗","🍓"], jauc: ["🍌","🐸","☀️","🌊","🌲","🍋"] },
                { limenis: 2, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🍌","☀️","🍋"], jauc: ["🍎","🦋","🌲","🚗","🐳","🍒"] },
                { limenis: 2, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🐸","🌲","🌿"], jauc: ["🍓","🍋","🐳","🎈","🍅","⭐"] },
                { limenis: 2, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["🐳","🌊","🐟"], jauc: ["🍎","🍌","🐸","🔥","🧀","🍒"] },
                { limenis: 2, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🎈","🍅","🍒"], jauc: ["🍋","🌿","🐟","☀️","🐊","👖"] },
                { limenis: 2, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["⭐","🐤","🧀"], jauc: ["🍒","🌲","🐳","🚗","🍎","🐸"] },
                { limenis: 2, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🐊","🍐","🐢"], jauc: ["🍅","🍌","🌊","🎈","☀️","🚗"] },
                { limenis: 2, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["👖","🧢","🦋"], jauc: ["🍎","☀️","🐸","🍓","🍋","🌲"] },
                { limenis: 2, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🚒","🐞","❤️"], jauc: ["🍌","🌲","🐳","⭐","🌿","🧀"] },
                { limenis: 2, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🌻","🔔","🍯"], jauc: ["🚗","🐸","🌊","🎈","🍎","🐟"] },
                { limenis: 3, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍎","🚗","🍓","🎈"], jauc: ["🍌","🐸","☀️","🌊","🌲","🍋","🐳","🧀"] },
                { limenis: 3, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🍌","☀️","🍋","⭐"], jauc: ["🍎","🦋","🌲","🚗","🐳","🍒","🐸","👖"] },
                { limenis: 3, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🐸","🌲","🌿","🐊"], jauc: ["🍓","🍋","🐳","🎈","🍅","⭐","🐟","🧀"] },
                { limenis: 3, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["🐳","🌊","🐟","👖"], jauc: ["🍎","🍌","🐸","🔥","🧀","🍒","☀️","🌲"] },
                { limenis: 3, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["🍅","🍒","🚒","🐞"], jauc: ["🍋","🌿","🐟","☀️","🐊","👖","⭐","🍐"] },
                { limenis: 3, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🐤","🧀","🌻","🔔"], jauc: ["🍒","🌲","🐳","🚗","🍎","🐸","🌊","🎈"] },
                { limenis: 3, krasaNos: "ZAĻOS", krasaHex: "#22C55E", merki: ["🍐","🐢","🍏","🥒"], jauc: ["🍅","🍌","🌊","🎈","☀️","🚗","🐳","⭐"] },
                { limenis: 3, krasaNos: "ZILOS", krasaHex: "#3B82F6", merki: ["🧢","🦋","💎","🫐"], jauc: ["🍎","☀️","🐸","🍓","🍋","🌲","🚗","🧀"] },
                { limenis: 3, krasaNos: "SARKANOS", krasaHex: "#EF4444", merki: ["❤️","🍎","🍓","🐞"], jauc: ["🍌","🌲","🐳","⭐","🌿","🧀","🐟","☀️"] },
                { limenis: 3, krasaNos: "DZELTENOS", krasaHex: "#EAB308", merki: ["🍯","☀️","🍌","🐤"], jauc: ["🚗","🐸","🌊","🎈","🍎","🐟","🌲","🍒"] }
            ]
        },
        {
            id: "saliec_puzli",
            nosaukums: "Saliec attēlu (Puzle)",
            ikona: "🧩",
            apraksts: "1. līm.: 4 gabali • 2. līm.: 6 gabali • 3. līm.: 9 gabali (10 attēli)",
            tips: "art_puzle",
            uzdevumi: [
                { nosaukums: "Varavīksnes tornis", gabali: ["🟥","🟧","🟨","🟩","🟦","🟪","🩷","🤍","🤎"] },
                { nosaukums: "Dabas aina", gabali: ["☀️","☁️","🌈","🌲","🏠","🌸","🐕","🚗","🌊"] },
                { nosaukums: "Augļu grozs", gabali: ["🍎","🍐","🍊","🍋","🍌","🍓","🍇","🍒","🥝"] },
                { nosaukums: "Meža draugi", gabali: ["🐻","🦊","🐇","🦔","🦉","🐿️","🦌","🐺","🐸"] },
                { nosaukums: "Skolas soma", gabali: ["✏️","🖊️","📏","✂️","📚","📓","🎒","🖍️","🎨"] },
                { nosaukums: "Transports", gabali: ["✈️","🚁","🚀","🚗","🚌","🚂","🚢","⛵","🚲"] },
                { nosaukums: "Saldumu galds", gabali: ["🎂","🍰","🧁","🍦","🍩","🍪","🍫","🍬","🍭"] },
                { nosaukums: "Jūras pasaule", gabali: ["🐳","🐬","🦈","🐙","🦀","🐠","🐡","🦐","🐚"] },
                { nosaukums: "Dārzeņi", gabali: ["🥕","🍅","🥒","🥔","🌽","🥦","🧅","🧄","🫑"] },
                { nosaukums: "Mūzikas grupa", gabali: ["🎸","🥁","🎺","🎹","🎻","🎷","🎤","🔔","🎵"] }
            ]
        },
        {
            id: "mozaikas_meistars",
            nosaukums: "Mozaīkas meistars",
            ikona: "💠",
            apraksts: "Saliec mozaīku pēc parauga! (15 varianti pa 3 līmeņiem)",
            tips: "art_mozaika",
            uzdevumi: [ { nosaukums: "Mozaīkas laukums" } ]
        },
        {
            id: "liela_buvesanas_darbnica",
            nosaukums: "Radošā darbnīca (Robots, Seja, Torta, Māja, Dārzs)",
            ikona: "🤖",
            apraksts: "Saliec pēc parauga robotu, seju, svētku torti, māju vai dārzu!",
            tips: "art_buve",
            uzdevumi: [ { nosaukums: "Būvēšanas darbnīca" } ]
        },
        {
            id: "uzzime_pats",
            nosaukums: "Uzzīmē pats (Brīvā lapa)",
            ikona: "✏️",
            apraksts: "Iegriez uzdevumu ratu un zīmē uz plašas digitālās lapas!",
            tips: "art_briva_lapa",
            uzdevumi: [ { nosaukums: "Brīvais zīmējums" } ]
        }
    );
}
window.addEventListener('DOMContentLoaded', () => {
    const prevLoad = window.loadTask;
    window.loadTask = function() {
        const cardEl = document.querySelector('.task-card');
        if (cardEl) { cardEl.style.maxWidth = ''; cardEl.style.padding = ''; }
        document.getElementById('taskQuestion').style.display = '';

        const radTypes = ['art_spogulis', 'art_krasu_detektivs', 'art_puzle', 'art_mozaika', 'art_buve', 'art_briva_lapa'];
        if (!currentTopic || !radTypes.includes(currentTopic.tips)) {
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

        if (currentTopic.tips === 'art_spogulis') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerText = '🪞 ATRODI PAREIZO SPOGUĻATTĒLU!';
            currentQuestionText = 'Atrodi pareizo spoguļattēlu!';

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:18px;';

            function buildGrid(arr, isTarget) {
                const box = document.createElement(isTarget ? 'div' : 'button');
                if (!isTarget) box.className = 'option-btn no-big-emoji';
                box.style.cssText = `display:grid; grid-template-columns:repeat(2, 42px); gap:6px; padding:12px; border-radius:18px; ${isTarget ? 'background:#E2E8F0; border:4px solid #64748B;' : 'min-width:116px; justify-content:center;'}`;
                arr.forEach(s => {
                    const cell = document.createElement('span');
                    cell.style.cssText = 'font-size:2rem; line-height:1.1; text-align:center;';
                    cell.innerText = s;
                    box.appendChild(cell);
                });
                return box;
            }

            const choices = shuffleArray([
                { arr: task.pareiza, ok: true },
                ...task.jauc.map(j => ({ arr: j, ok: false }))
            ]);

            const row = document.createElement('div');
            row.style.cssText = 'display:flex; gap:16px; flex-wrap:wrap; justify-content:center;';
            choices.forEach(ch => {
                const btn = buildGrid(ch.arr, false);
                btn.onclick = () => checkAnswer(btn, ch.ok ? '1' : '0', '1');
                row.appendChild(btn);
            });

            wrap.appendChild(buildGrid(task.kreisa, true));
            wrap.appendChild(row);
            optionsRow.appendChild(wrap);
            return;
        }

        if (currentTopic.tips === 'art_krasu_detektivs') {
            const filtered = currentTopic.uzdevumi.filter(t => t.limenis === currentLevel);
            const task = filtered[currentTaskIndex % filtered.length];
            document.getElementById('taskQuestion').innerHTML = `🔎 ATRODI VISUS <span style="color:${task.krasaHex}; text-decoration:underline;">${task.krasaNos}</span> PRIEKŠMETUS!`;
            currentQuestionText = `Atrodi visus ${task.krasaNos.toLowerCase()} priekšmetus!`;

            const pool = shuffleArray([...task.merki, ...task.jauc]);
            const cols = currentLevel === 1 ? 3 : 4;
            const grid = document.createElement('div');
            grid.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, 1fr); gap:12px; width:100%; max-width:520px; margin:0 auto;`;

            let found = 0;
            pool.forEach(sym => {
                const b = document.createElement('button');
                b.className = 'option-btn no-big-emoji';
                b.style.cssText = 'min-width:0; width:100%; height:92px; font-size:3.2rem; padding:0; display:flex; align-items:center; justify-content:center;';
                b.innerText = sym;
                b.onclick = () => {
                    if (b.classList.contains('correct')) return;
                    if (task.merki.includes(sym)) {
                        b.classList.add('correct');
                        found++;
                        if (found === task.merki.length) {
                            feedback.style.color = '#16A34A';
                            feedback.innerText = '🌟 MALACIS! Visi atrasti!';
                            setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                        }
                    } else {
                        b.classList.add('wrong');
                        setTimeout(() => b.classList.remove('wrong'), 600);
                    }
                };
                grid.appendChild(b);
            });
            optionsRow.appendChild(grid);
            return;
        }

        if (currentTopic.tips === 'art_puzle') {
            const task = currentTopic.uzdevumi[currentTaskIndex % currentTopic.uzdevumi.length];
            const count = currentLevel === 1 ? 4 : (currentLevel === 2 ? 6 : 9);
            const cols = currentLevel === 1 ? 2 : 3;
            const target = task.gabali.slice(0, count);
            let current = shuffleArray([...target]);
            if (current.every((v, i) => v === target[i])) current.reverse();

            document.getElementById('taskQuestion').innerText = `🧩 SALIEC PUZLI: ${task.nosaukums}`;
            currentQuestionText = `Saliec puzli: ${task.nosaukums}. Maini gabaliņus vietām!`;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; gap:28px; align-items:center; flex-wrap:wrap; justify-content:center;';

            const refBox = document.createElement('div');
            refBox.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:6px;';
            refBox.innerHTML = '<strong style="font-size:0.95rem; color:#475569;">PARAUGS</strong>';
            const refGrid = document.createElement('div');
            refGrid.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, 44px); gap:4px; background:#E2E8F0; padding:8px; border-radius:14px; border:2px solid #94A3B8;`;
            target.forEach(s => {
                const sp = document.createElement('div');
                sp.className = 'no-big-emoji';
                sp.style.cssText = 'width:44px; height:44px; background:#FFFFFF; border-radius:8px; display:flex; align-items:center; justify-content:center; font-size:1.8rem;';
                sp.innerText = s;
                refGrid.appendChild(sp);
            });
            refBox.appendChild(refGrid);

            const board = document.createElement('div');
            board.style.cssText = `display:grid; grid-template-columns:repeat(${cols}, 76px); gap:8px; background:#CBD5E1; padding:12px; border-radius:18px; border:3px solid #64748B;`;
            let selectedIdx = null;

            function renderBoard() {
                board.innerHTML = '';
                current.forEach((s, idx) => {
                    const btn = document.createElement('button');
                    btn.className = 'option-btn no-big-emoji puzle-tile';
                    const isRight = s === target[idx];
                    btn.style.cssText = `font-size:2.8rem; display:flex; align-items:center; justify-content:center; ${selectedIdx === idx ? 'border:4px solid #2563EB !important; transform:scale(1.06);' : ''} ${isRight ? 'background:#DCFCE7 !important;' : ''}`;
                    btn.innerText = s;
                    btn.onclick = () => {
                        if (selectedIdx === null) { selectedIdx = idx; renderBoard(); }
                        else {
                            [current[selectedIdx], current[idx]] = [current[idx], current[selectedIdx]];
                            selectedIdx = null;
                            renderBoard();
                            if (current.every((v, i) => v === target[i])) {
                                feedback.style.color = '#16A34A';
                                feedback.innerText = '🌟 IZCILI! Puzle salikta!';
                                setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                            }
                        }
                    };
                    board.appendChild(btn);
                });
            }
            renderBoard();

            wrap.appendChild(refBox);
            wrap.appendChild(board);
            optionsRow.appendChild(wrap);
            return;
        }
        if (currentTopic.tips === 'art_mozaika') {
            const tasksByLvl = {
                1: [
                    { nos: "Sarkans rāmis", cols: 3, grid: ["🟥","🟥","🟥","🟥","","🟥","🟥","🟥","🟥"] },
                    { nos: "Krāsainas svītras", cols: 3, grid: ["🟥","🟥","🟥","🟨","🟨","🟨","🟩","🟩","🟩"] },
                    { nos: "Zilais krusts", cols: 3, grid: ["","🟦","","🟦","🟦","🟦","","🟦",""] },
                    { nos: "Šaha galdiņš", cols: 3, grid: ["🟡","","🟡","","🟡","","🟡","","🟡"] },
                    { nos: "Stūri", cols: 3, grid: ["🟩","","🟩","","","","🟩","","🟩"] }
                ],
                2: [
                    { nos: "Mājiņa", cols: 4, grid: ["","🔺","🔺","","🟥","🟥","🟥","🟥","🟥","🟨","🟨","🟥","🟥","🟫","🟫","🟥"] },
                    { nos: "Eglīte", cols: 4, grid: ["","🟩","🟩","","🟩","🟩","🟩","🟩","🟩","🟩","🟩","🟩","","🟫","🟫",""] },
                    { nos: "Puķīte", cols: 4, grid: ["","🔴","🔴","","🔴","🟡","🟡","🔴","","🟩","🟩","","","🟩","🟩",""] },
                    { nos: "Saulīte", cols: 4, grid: ["🟡","","","🟡","","🟡","🟡","","","🟡","🟡","","🟡","","","🟡"] },
                    { nos: "Sēnīte", cols: 4, grid: ["","🟥","🟥","","🟥","🟥","🟥","🟥","","🟨","🟨","","","🟨","🟨",""] }
                ],
                3: [
                    { nos: "Sirsniņa", cols: 5, grid: ["","🟥","","🟥","","🟥","🟥","🟥","🟥","🟥","","🟥","🟥","🟥","","","🟥","","",""] },
                    { nos: "Kuģītis", cols: 5, grid: ["","","🔺","","","","🔺","🔺","","","🟫","🟫","🟫","🟫","🟫","🟦","🟦","🟦","🟦","🟦"] },
                    { nos: "Taurenis", cols: 5, grid: ["🟪","🟪","","🟪","🟪","🟪","🟪","🟨","🟪","🟪","🟪","🟪","🟨","🟪","🟪","🟪","","","🟪",""] },
                    { nos: "Robots", cols: 5, grid: ["","🟦","🟦","🟦","","","🟦","🟨","🟦","","🟩","🟩","🟩","🟩","🟩","","🟩","","🟩",""] },
                    { nos: "Zvaigzne", cols: 5, grid: ["","","⭐","","","","⭐","⭐","⭐","","⭐","⭐","⭐","⭐","⭐","","⭐","","⭐",""] }
                ]
            };
            const list = tasksByLvl[currentLevel];
            const task = list[currentTaskIndex % list.length];
            const shapes = ["🟥","🟨","🟩","🟦","🟪","🟫","🔴","🟡","🔺","⭐"];
            let activeShape = shapes[0];
            const userArr = new Array(task.grid.length).fill("");

            document.getElementById('taskQuestion').innerText = `💠 SALIEC MOZAIKU: ${task.nos}`;
            currentQuestionText = `Saliec mozaīku pēc parauga: ${task.nos}`;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:10px;';

            const pal = document.createElement('div');
            pal.style.cssText = 'display:flex; gap:6px; flex-wrap:wrap; justify-content:center;';
            shapes.forEach((sh, i) => {
                const b = document.createElement('button');
                b.className = 'btn-ui no-big-emoji';
                b.style.cssText = `padding:5px 9px; font-size:1.55rem; ${i === 0 ? 'border:3px solid #0F172A; background:#DBEAFE;' : ''}`;
                b.innerText = sh;
                b.onclick = () => {
                    activeShape = sh;
                    pal.querySelectorAll('button').forEach(x => { x.style.border = '2px solid #CBD5E1'; x.style.background = '#FFFFFF'; });
                    b.style.border = '3px solid #0F172A'; b.style.background = '#DBEAFE';
                };
                pal.appendChild(b);
            });

            const boards = document.createElement('div');
            boards.style.cssText = 'display:flex; gap:24px; align-items:center; flex-wrap:wrap; justify-content:center;';

            const refG = document.createElement('div');
            refG.style.cssText = `display:grid; grid-template-columns:repeat(${task.cols}, 38px); gap:3px; background:#E2E8F0; padding:8px; border-radius:14px; border:2px solid #94A3B8;`;
            task.grid.forEach(s => {
                const c = document.createElement('div');
                c.className = 'no-big-emoji';
                c.style.cssText = 'width:38px; height:38px; background:#FFFFFF; border-radius:6px; display:flex; align-items:center; justify-content:center; font-size:1.45rem;';
                c.innerText = s;
                refG.appendChild(c);
            });

            const workG = document.createElement('div');
            workG.style.cssText = `display:grid; grid-template-columns:repeat(${task.cols}, 48px); gap:4px; background:#CBD5E1; padding:10px; border-radius:16px; border:3px solid #64748B;`;
            task.grid.forEach((_, idx) => {
                const c = document.createElement('button');
                c.className = 'no-big-emoji';
                c.style.cssText = 'width:48px; height:48px; background:#FFFFFF; border:1px solid #94A3B8; border-radius:8px; font-size:1.85rem; cursor:pointer; display:flex; align-items:center; justify-content:center;';
                c.onclick = () => {
                    const nextVal = (userArr[idx] === activeShape) ? "" : activeShape;
                    userArr[idx] = nextVal;
                    c.innerText = nextVal;
                    if (userArr.every((v, i) => v === task.grid[i])) {
                        feedback.style.color = '#16A34A';
                        feedback.innerText = '🌟 PRECĪZI! Mozaīka salikta!';
                        setTimeout(() => { currentTaskIndex++; loadTask(); }, 1300);
                    }
                };
                workG.appendChild(c);
            });

            boards.appendChild(refG);
            boards.appendChild(workG);
            wrap.appendChild(pal);
            wrap.appendChild(boards);
            optionsRow.appendChild(wrap);
            return;
        }
        if (currentTopic.tips === 'art_buve') {
            const modes = [
                { id: 'robots', nos: '🤖 Robots', dalas: [
                    { v: 'Galva', opts: ['🤖','👾','📺','🛸','🎃'] },
                    { v: 'Ķermenis', opts: ['🟦','🟥','🟨','🟩','🟪'] },
                    { v: 'Rokas (2)', opts: ['🦾','💪','🔧','⚡','🧲'] },
                    { v: 'Kājas (2)', opts: ['🦿','🚀','🛞','👢','🥾'] }
                ]},
                { id: 'seja', nos: '😊 Seja', dalas: [
                    { v: 'Cepure/Mati', opts: ['👑','🎩','🧢','🎀','🌸'] },
                    { v: 'Acis (2)', opts: ['👁️','⭐','❤️','😎','🔵'] },
                    { v: 'Deguns', opts: ['👃','🔴','🥕','🐽','💎'] },
                    { v: 'Mute', opts: ['😄','😮','😛','😁','🥳'] }
                ]},
                { id: 'torte', nos: '🎂 Torta', dalas: [
                    { v: 'Sveces', opts: ['🕯️','🎆','⭐','💖','👑'] },
                    { v: 'Ogas', opts: ['🍓','🍒','🫐','🍌','🍊'] },
                    { v: 'Krēms', opts: ['🍦','🍫','🍯','🍧','🍬'] },
                    { v: 'Pamatne', opts: ['🍰','🎂','🧁','🥧','🧇'] }
                ]},
                { id: 'maja', nos: '🏠 Māja', dalas: [
                    { v: 'Debesis', opts: ['☀️','🌈','🌙','☁️','⭐'] },
                    { v: 'Jumts', opts: ['🔺','⛺','🏰','🍄','🏛️'] },
                    { v: 'Sienas', opts: ['🧱','🪵','🏠','🏡','🏢'] },
                    { v: 'Pagalms', opts: ['🌲','🌸','🐕','🚗','⛲'] }
                ]},
                { id: 'darzs', nos: '🌻 Dārzs', dalas: [
                    { v: 'Debesis', opts: ['🦋','🐝','🐦','☀️','🌈'] },
                    { v: 'Koki', opts: ['🌳','🌲','🌴','🍎','🍒'] },
                    { v: 'Puķes', opts: ['🌻','🌷','🌹','🌼','🌺'] },
                    { v: 'Zeme', opts: ['🐇','🦔','🐸','🐈','🍄'] }
                ]}
            ];

            const curMode = modes[currentTaskIndex % modes.length];
            const targetIdx = curMode.dalas.map((_, i) => (currentTaskIndex + i + 1) % 5);
            const target = curMode.dalas.map((d, i) => d.opts[targetIdx[i]]);
            const chosen = curMode.dalas.map(d => d.opts[0]);

            document.getElementById('taskQuestion').innerText = `✨ SALIEC PĒC PARAUGA: ${curMode.nos}`;
            currentQuestionText = `Saliec pēc parauga: ${curMode.nos}`;

            function renderFigureHTML(arr, modeId) {
                if (modeId === 'robots') {
                    return `<div style="font-size:2.6rem;">${arr[0]}</div>
                            <div style="display:flex; align-items:center; justify-content:center; gap:2px; font-size:2.3rem;">
                                <span style="transform:scaleX(-1); display:inline-block;">${arr[2]}</span>
                                <span style="font-size:2.8rem;">${arr[1]}</span>
                                <span>${arr[2]}</span>
                            </div>
                            <div style="display:flex; justify-content:center; gap:6px; font-size:2.2rem;">
                                <span style="transform:scaleX(-1); display:inline-block;">${arr[3]}</span>
                                <span>${arr[3]}</span>
                            </div>`;
                }
                if (modeId === 'seja') {
                    return `<div style="font-size:2.4rem;">${arr[0]}</div>
                            <div style="display:flex; justify-content:center; gap:10px; font-size:2rem;"><span>${arr[1]}</span><span>${arr[1]}</span></div>
                            <div style="font-size:1.9rem;">${arr[2]}</div>
                            <div style="font-size:2.3rem;">${arr[3]}</div>`;
                }
                if (modeId === 'torte') {
                    return `<div style="display:flex; justify-content:center; gap:6px; font-size:1.9rem;"><span>${arr[0]}</span><span>${arr[0]}</span><span>${arr[0]}</span></div>
                            <div style="display:flex; justify-content:center; gap:6px; font-size:1.9rem;"><span>${arr[1]}</span><span>${arr[1]}</span><span>${arr[1]}</span></div>
                            <div style="display:flex; justify-content:center; gap:4px; font-size:2rem;"><span>${arr[2]}</span><span>${arr[2]}</span></div>
                            <div style="display:flex; justify-content:center; gap:2px; font-size:2.3rem;"><span>${arr[3]}</span><span>${arr[3]}</span></div>`;
                }
                if (modeId === 'maja') {
                    return `<div style="font-size:2.1rem;">${arr[0]}</div>
                            <div style="font-size:2.8rem; line-height:0.9;">${arr[1]}</div>
                            <div style="display:flex; justify-content:center; font-size:2.5rem;"><span>${arr[2]}</span><span>${arr[2]}</span></div>
                            <div style="display:flex; justify-content:center; gap:8px; font-size:2rem;"><span>${arr[3]}</span><span>${arr[3]}</span></div>`;
                }
                return `<div style="display:flex; justify-content:center; gap:12px; font-size:2rem;"><span>${arr[0]}</span><span>${arr[0]}</span></div>
                        <div style="display:flex; justify-content:center; gap:8px; font-size:2.5rem;"><span>${arr[1]}</span><span>${arr[1]}</span></div>
                        <div style="display:flex; justify-content:center; gap:8px; font-size:2.1rem;"><span>${arr[2]}</span><span>${arr[2]}</span><span>${arr[2]}</span></div>
                        <div style="display:flex; justify-content:center; gap:12px; font-size:2rem;"><span>${arr[3]}</span><span>${arr[3]}</span></div>`;
            }

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:10px; width:100%;';

            const tabs = document.createElement('div');
            tabs.style.cssText = 'display:flex; gap:8px; flex-wrap:wrap; justify-content:center;';
            modes.forEach((m, idx) => {
                const tb = document.createElement('button');
                tb.className = 'btn-ui';
                tb.style.cssText = `padding:5px 12px; font-size:0.95rem; ${idx === (currentTaskIndex % modes.length) ? 'background:#DBEAFE; border-color:#2563EB;' : ''}`;
                tb.innerText = m.nos;
                tb.onclick = () => { currentTaskIndex = idx; loadTask(); };
                tabs.appendChild(tb);
            });

            const mainArea = document.createElement('div');
            mainArea.style.cssText = 'display:flex; gap:18px; align-items:center; flex-wrap:wrap; justify-content:center;';

            const refCard = document.createElement('div');
            refCard.className = 'no-big-emoji';
            refCard.style.cssText = 'width:155px; background:#F1F5F9; border:3px solid #64748B; border-radius:20px; padding:8px; display:flex; flex-direction:column; align-items:center; line-height:1.1;';
            refCard.innerHTML = `<strong style="font-size:0.85rem; color:#475569; margin-bottom:4px;">PARAUGS</strong>` + renderFigureHTML(target, curMode.id);

            const workCard = document.createElement('div');
            workCard.className = 'no-big-emoji';
            workCard.style.cssText = 'width:165px; background:#FFFFFF; border:4px solid #3B82F6; border-radius:20px; padding:8px; display:flex; flex-direction:column; align-items:center; line-height:1.1;';

            function updateWork() {
                workCard.innerHTML = `<strong style="font-size:0.85rem; color:#2563EB; margin-bottom:4px;">TAVS DARBS</strong>` + renderFigureHTML(chosen, curMode.id);
                if (chosen.every((v, i) => v === target[i])) {
                    workCard.style.borderColor = '#16A34A';
                    workCard.style.background = '#DCFCE7';
                    feedback.style.color = '#16A34A';
                    feedback.innerText = '🌟 PRECĪZI! Salikts tieši tāpat kā paraugā!';
                    setTimeout(() => { currentTaskIndex++; loadTask(); }, 1500);
                }
            }
            updateWork();

            const controls = document.createElement('div');
            controls.style.cssText = 'display:flex; flex-direction:column; gap:6px;';
            curMode.dalas.forEach((part, pIdx) => {
                const row = document.createElement('div');
                row.style.cssText = 'display:flex; align-items:center; gap:5px; background:#F1F5F9; padding:5px 8px; border-radius:12px;';
                row.innerHTML = `<strong style="min-width:85px; font-size:0.9rem;">${part.v}:</strong>`;
                part.opts.forEach(opt => {
                    const ob = document.createElement('button');
                    ob.className = 'btn-ui no-big-emoji';
                    ob.style.cssText = 'padding:3px 7px; font-size:1.55rem;';
                    ob.innerText = opt;
                    ob.onclick = () => { chosen[pIdx] = opt; updateWork(); };
                    row.appendChild(ob);
                });
                controls.appendChild(row);
            });

            mainArea.appendChild(refCard);
            mainArea.appendChild(workCard);
            mainArea.appendChild(controls);
            wrap.appendChild(tabs);
            wrap.appendChild(mainArea);
            optionsRow.appendChild(wrap);
            return;
        }
        if (currentTopic.tips === 'art_briva_lapa') {
            const prompts = [
                { sym: "🏠 ☀️ 🌲", txt: "Uzzīmē savu sapņu MĀJU ar sauli un kokiem!" },
                { sym: "🦋 🌸 🌈", txt: "Uzzīmē krāsainu TAURENI virs puķēm un varavīksnes!" },
                { sym: "🤖 ⚡ 🚀", txt: "Uzzīmē jautru ROBOTU ar antenām un pogām!" },
                { sym: "🐟 🌊 🐙", txt: "Uzzīmē zemūdens pasauli ar ZIVI un astoņkāji!" },
                { sym: "🎂 🕯️ 🍓", txt: "Uzzīmē lielu SVĒTKU TORTI ar svecītēm un ogām!" },
                { sym: "🚗 🛣️ 🚦", txt: "Uzzīmē ātru MAŠĪNU uz ceļa pie luksofora!" },
                { sym: "⛄ ❄️ 🌲", txt: "Uzzīmē SNIEGAVĪRU ar burkāna degunu un cepuri!" },
                { sym: "🐈 🧶 🥛", txt: "Uzzīmē pūkainu KAĶĪTI ar garām ūsām!" },
                { sym: "🍎 🍐 🍌", txt: "Uzzīmē pilnu AUGĻU GROZU ar āboliem un banāniem!" },
                { sym: "🌳 🦔 🍄", txt: "Uzzīmē rudens MEŽU ar ezi un sēnēm!" },
                { sym: "⛵ 🌊 ☀️", txt: "Uzzīmē BURULAIVU jūrā saulainā dienā!" },
                { sym: "🦖 🌋 🌴", txt: "Uzzīmē draudzīgu DINOZAURU pie palmām!" },
                { sym: "👑 🏰 🐉", txt: "Uzzīmē pasaku PILI ar torņiem un karogiem!" },
                { sym: "🚀 🌙 ⭐", txt: "Uzzīmē RAĶETI kosmosā pie mēness un zvaigznēm!" },
                { sym: "🌻 🐝 🐞", txt: "Uzzīmē lielu SAULESPUĶI ar biti un mārīti!" }
            ];

            let curPrompt = prompts[currentTaskIndex % prompts.length];
            document.getElementById('taskQuestion').style.display = 'none';
            currentQuestionText = curPrompt.txt;

            if (cardEl) { cardEl.style.maxWidth = '96vw'; cardEl.style.padding = '12px 16px'; }

            const colors = ["#1E293B","#EF4444","#3B82F6","#22C55E","#EAB308","#A855F7","#EC4899","#F97316","#92400E","#38BDF8"];
            let brushColor = colors[0];
            let brushSize = 8;

            const wrap = document.createElement('div');
            wrap.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:8px; width:100%;';

            const wheelBox = document.createElement('div');
            wheelBox.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:12px; background:#FEF9C3; border:3px solid #EAB308; border-radius:18px; padding:8px 16px; width:100%; max-width:960px; flex-wrap:wrap;';

            const promptView = document.createElement('div');
            promptView.style.cssText = 'display:flex; align-items:center; gap:12px; flex:1;';
            promptView.innerHTML = `<span class="no-big-emoji" style="font-size:2.4rem; background:#FFFFFF; padding:4px 10px; border-radius:12px; border:2px solid #FDE047;">${curPrompt.sym}</span><strong style="font-size:1.25rem; color:#1E293B;">${curPrompt.txt}</strong>`;

            const spinBtn = document.createElement('button');
            spinBtn.className = 'btn-ui';
            spinBtn.style.cssText = 'background:#FACC15; border-color:#CA8A04; font-size:1.1rem; padding:8px 16px; font-weight:800;';
            spinBtn.innerText = '🎲 Iegriez uzdevumu!';
            spinBtn.onclick = () => {
                spinBtn.disabled = true;
                let spins = 0;
                const timer = setInterval(() => {
                    const rnd = prompts[Math.floor(Math.random() * prompts.length)];
                    promptView.innerHTML = `<span class="no-big-emoji" style="font-size:2.4rem; background:#FFFFFF; padding:4px 10px; border-radius:12px; border:2px solid #FDE047;">${rnd.sym}</span><strong style="font-size:1.25rem; color:#1E293B;">${rnd.txt}</strong>`;
                    spins++;
                    if (spins > 10) {
                        clearInterval(timer);
                        curPrompt = rnd;
                        currentQuestionText = rnd.txt;
                        spinBtn.disabled = false;
                        speakQuestion();
                    }
                }, 85);
            };
            wheelBox.appendChild(promptView);
            wheelBox.appendChild(spinBtn);

            const toolbar = document.createElement('div');
            toolbar.style.cssText = 'display:flex; gap:7px; flex-wrap:wrap; justify-content:center; align-items:center;';
            colors.forEach((col, i) => {
                const cb = document.createElement('button');
                cb.className = 'col-dot';
                cb.style.cssText = `width:32px; height:32px; border-radius:50%; background:${col}; border:${i===0 ? '4px solid #0F172A' : '2px solid #94A3B8'}; cursor:pointer;`;
                cb.onclick = () => {
                    brushColor = col;
                    toolbar.querySelectorAll('.col-dot').forEach(x => x.style.border = '2px solid #94A3B8');
                    cb.style.border = '4px solid #0F172A';
                };
                toolbar.appendChild(cb);
            });

            [4, 10, 22].forEach((sz, idx) => {
                const sb = document.createElement('button');
                sb.className = 'btn-ui';
                sb.style.cssText = 'padding:4px 10px; font-size:0.95rem;';
                sb.innerText = idx === 0 ? '✏️' : (idx === 1 ? '🖌️' : '🖍️');
                sb.onclick = () => { brushSize = sz; };
                toolbar.appendChild(sb);
            });

            const eraserBtn = document.createElement('button');
            eraserBtn.className = 'btn-ui';
            eraserBtn.style.cssText = 'padding:4px 10px; font-size:0.95rem; background:#FEF3C7;';
            eraserBtn.innerText = '🧽 Dzēst';
            eraserBtn.onclick = () => { brushColor = '#FFFFFF'; brushSize = 26; };
            toolbar.appendChild(eraserBtn);

            const canvas = document.createElement('canvas');
            canvas.width = 960; canvas.height = 350;
            canvas.style.cssText = 'background:#FFFFFF; border:3px solid #94A3B8; border-radius:18px; touch-action:none; cursor:crosshair; width:100%; max-width:960px; height:auto;';
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height);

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
                ctx.strokeStyle = brushColor; ctx.lineWidth = brushSize; ctx.lineCap = 'round';
                ctx.lineTo(p.x, p.y); ctx.stroke();
            });
            window.addEventListener('pointerup', () => { drawing = false; });

            const bottomRow = document.createElement('div');
            bottomRow.style.cssText = 'display:flex; gap:12px;';
            bottomRow.innerHTML = '<button class="btn-ui" style="background:#FEE2E2; padding:6px 14px;" id="clearFreeBtn">🗑 Jauna lapa</button><button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; padding:6px 16px;" id="doneFreeBtn">✓ GATAVS! Apskatīt darbu</button>';

            wrap.appendChild(wheelBox);
            wrap.appendChild(toolbar);
            wrap.appendChild(canvas);
            wrap.appendChild(bottomRow);
            optionsRow.appendChild(wrap);
            document.getElementById('clearFreeBtn').onclick = () => { ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, canvas.width, canvas.height); feedback.innerText = ''; };
            document.getElementById('doneFreeBtn').onclick = () => { feedback.style.color = '#16A34A'; feedback.innerText = '🌟 BRĪNIŠĶĪGS ZĪMĒJUMS! Malacis!'; };
        }
    };
});
