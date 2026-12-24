if (typeof KRATUVE !== 'undefined') {
    KRATUVE.matematika = {
        nosaukums: "Matemātika",
        temas: [
            {
                id: "ciparu_rakstisana",
                nosaukums: "Ciparu rakstīšana (0–9)",
                ikona: "✍️",
                apraksts: "1. pārvelc • 2. raksti pēc parauga • 3. raksti pēc vārda",
                tips: "rakstisana",
                uzdevumi: [
                    { burts: "0", vards: "NULLE", simbols: "⭕" },
                    { burts: "1", vards: "VIENS", simbols: "1️⃣" },
                    { burts: "2", vards: "DIVI", simbols: "2️⃣" },
                    { burts: "3", vards: "TRĪS", simbols: "3️⃣" },
                    { burts: "4", vards: "ČETRI", simbols: "4️⃣" },
                    { burts: "5", vards: "PIEČI", simbols: "5️⃣" },
                    { burts: "6", vards: "SEŠI", simbols: "6️⃣" },
                    { burts: "7", vards: "SEPTIŅI", simbols: "7️⃣" },
                    { burts: "8", vards: "ASTOŅI", simbols: "8️⃣" },
                    { burts: "9", vards: "DEVIŅI", simbols: "9️⃣" }
                ]
            },
            {
                id: "skaitisana",
                nosaukums: "Skaitīšana un daudzums",
                ikona: "🔢",
                apraksts: "Priekšmetu saskaitīšana līdz 5, 10 un 20 (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "CIK KOPĀ?", simbols: "🍎 🍎", varianti: ["2", "4"], pareiza: "2" },
                    { limenis: 1, jautajums: "CIK KOPĀ?", simbols: "🍐 🍐 🍐 🍐", varianti: ["4", "2"], pareiza: "4" },
                    { limenis: 1, jautajums: "CIK KOPĀ?", simbols: "⭐ ⭐ ⭐", varianti: ["3", "5"], pareiza: "3" },
                    { limenis: 1, jautajums: "CIK KOPĀ?", simbols: "🚗 🚗 🚗 🚗 🚗", varianti: ["5", "3"], pareiza: "5" },
                    { limenis: 2, jautajums: "CIK KOPĀ?", simbols: "🍌 🍌 🍌 🍌 🍌 🍌 🍌", varianti: ["7", "6", "8"], pareiza: "7" },
                    { limenis: 2, jautajums: "CIK KOPĀ?", simbols: "🌸 🌸 🌸 🌸 🌸 🌸 🌸 🌸", varianti: ["8", "7", "9"], pareiza: "8" },
                    { limenis: 2, jautajums: "CIK KOPĀ?", simbols: "🐟 🐟 🐟 🐟 🐟 🐟", varianti: ["6", "5", "7"], pareiza: "6" },
                    { limenis: 2, jautajums: "CIK KOPĀ?", simbols: "❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️", varianti: ["10", "9", "8"], pareiza: "10" },
                    { limenis: 3, jautajums: "CIK KOPĀ? (10 + 3)", simbols: "🔵🔵🔵🔵🔵 🔵🔵🔵🔵🔵 🔴🔴🔴", varianti: ["13", "12", "14", "15"], pareiza: "13" },
                    { limenis: 3, jautajums: "CIK KOPĀ? (10 + 6)", simbols: "🔵🔵🔵🔵🔵 🔵🔵🔵🔵🔵 🔴🔴🔴🔴🔴🔴", varianti: ["16", "15", "17", "14"], pareiza: "16" },
                    { limenis: 3, jautajums: "CIK KOPĀ? (10 + 8)", simbols: "🔵🔵🔵🔵🔵 🔵🔵🔵🔵🔵 🔴🔴🔴🔴🔴🔴🔴🔴", varianti: ["18", "17", "19", "16"], pareiza: "18" },
                    { limenis: 3, jautajums: "TRŪKSTOŠAIS SKAITLIS: 14, __, 16", simbols: "🔢", varianti: ["15", "13", "17", "12"], pareiza: "15" }
                ]
            },
            {
                id: "salidzinasana",
                nosaukums: "Skaitļu salīdzināšana",
                ikona: "⚖️",
                apraksts: "Vizuāla un skaitļu salīdzināšana: >, <, = (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "SALĪDZINI! (2  _  4)", simbols: "🍎🍎   ⚖️   🍎🍎🍎🍎", varianti: ["<", ">"], pareiza: "<" },
                    { limenis: 1, jautajums: "SALĪDZINI! (5  _  2)", simbols: "⭐⭐⭐⭐⭐   ⚖️   ⭐⭐", varianti: [">", "<"], pareiza: ">" },
                    { limenis: 1, jautajums: "SALĪDZINI! (3  _  3)", simbols: "🔵🔵🔵   ⚖️   🔵🔵🔵", varianti: ["=", ">"], pareiza: "=" },
                    { limenis: 1, jautajums: "SALĪDZINI! (1  _  4)", simbols: "🍌   ⚖️   🍌🍌🍌🍌", varianti: ["<", ">"], pareiza: "<" },
                    { limenis: 2, jautajums: "SALĪDZINI: 9  _  6", simbols: "⚖️", varianti: [">", "<", "="], pareiza: ">" },
                    { limenis: 2, jautajums: "SALĪDZINI: 7  _  10", simbols: "⚖️", varianti: ["<", ">", "="], pareiza: "<" },
                    { limenis: 2, jautajums: "SALĪDZINI: 8  _  8", simbols: "⚖️", varianti: ["=", "<", ">"], pareiza: "=" },
                    { limenis: 2, jautajums: "SALĪDZINI: 4  _  9", simbols: "⚖️", varianti: ["<", ">", "="], pareiza: "<" },
                    { limenis: 3, jautajums: "SALĪDZINI: 14  _  19", simbols: "⚖️", varianti: ["<", ">", "="], pareiza: "<" },
                    { limenis: 3, jautajums: "SALĪDZINI: 17  _  12", simbols: "⚖️", varianti: [">", "<", "="], pareiza: ">" },
                    { limenis: 3, jautajums: "SALĪDZINI: 5 + 3  _  8", simbols: "⚖️", varianti: ["=", ">", "<"], pareiza: "=" },
                    { limenis: 3, jautajums: "SALĪDZINI: 10 + 5  _  12", simbols: "⚖️", varianti: [">", "<", "="], pareiza: ">" }
                ]
            },
            {
                id: "saskaitisana",
                nosaukums: "Saskaitīšana",
                ikona: "➕",
                apraksts: "Saskaitīšana līdz 5, 10 un 20 (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "APRĒĶINI: 1 + 1 = ?", simbols: "🍎 + 🍎", varianti: ["2", "3"], pareiza: "2" },
                    { limenis: 1, jautajums: "APRĒĶINI: 2 + 1 = ?", simbols: "⭐⭐ + ⭐", varianti: ["3", "4"], pareiza: "3" },
                    { limenis: 1, jautajums: "APRĒĶINI: 2 + 2 = ?", simbols: "🔵🔵 + 🔵🔵", varianti: ["4", "5"], pareiza: "4" },
                    { limenis: 1, jautajums: "APRĒĶINI: 3 + 2 = ?", simbols: "🍒🍒🍒 + 🍒🍒", varianti: ["5", "4"], pareiza: "5" },
                    { limenis: 2, jautajums: "APRĒĶINI: 4 + 3 = ?", simbols: "➕", varianti: ["7", "6", "8"], pareiza: "7" },
                    { limenis: 2, jautajums: "APRĒĶINI: 5 + 4 = ?", simbols: "➕", varianti: ["9", "8", "10"], pareiza: "9" },
                    { limenis: 2, jautajums: "APRĒĶINI: 6 + 2 = ?", simbols: "➕", varianti: ["8", "7", "9"], pareiza: "8" },
                    { limenis: 2, jautajums: "APRĒĶINI: 7 + 3 = ?", simbols: "➕", varianti: ["10", "9", "11"], pareiza: "10" },
                    { limenis: 3, jautajums: "APRĒĶINI: 8 + 4 = ?", simbols: "➕", varianti: ["12", "11", "13", "14"], pareiza: "12" },
                    { limenis: 3, jautajums: "APRĒĶINI: 9 + 6 = ?", simbols: "➕", varianti: ["15", "14", "16", "13"], pareiza: "15" },
                    { limenis: 3, jautajums: "APRĒĶINI: 12 + 5 = ?", simbols: "➕", varianti: ["17", "16", "18", "15"], pareiza: "17" },
                    { limenis: 3, jautajums: "APRĒĶINI: 14 + 6 = ?", simbols: "➕", varianti: ["20", "18", "19", "16"], pareiza: "20" }
                ]
            },
            {
                id: "atnemsana",
                nosaukums: "Atņemšana",
                ikona: "➖",
                apraksts: "Atņemšana līdz 5, 10 un 20 (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "APRĒĶINI: 3 − 1 = ?", simbols: "🍎 🍎 ❌", varianti: ["2", "1"], pareiza: "2" },
                    { limenis: 1, jautajums: "APRĒĶINI: 4 − 2 = ?", simbols: "➖", varianti: ["2", "3"], pareiza: "2" },
                    { limenis: 1, jautajums: "APRĒĶINI: 5 − 1 = ?", simbols: "➖", varianti: ["4", "3"], pareiza: "4" },
                    { limenis: 1, jautajums: "APRĒĶINI: 5 − 3 = ?", simbols: "➖", varianti: ["2", "3"], pareiza: "2" },
                    { limenis: 2, jautajums: "APRĒĶINI: 8 − 3 = ?", simbols: "➖", varianti: ["5", "4", "6"], pareiza: "5" },
                    { limenis: 2, jautajums: "APRĒĶINI: 10 − 4 = ?", simbols: "➖", varianti: ["6", "5", "7"], pareiza: "6" },
                    { limenis: 2, jautajums: "APRĒĶINI: 9 − 5 = ?", simbols: "➖", varianti: ["4", "3", "5"], pareiza: "4" },
                    { limenis: 2, jautajums: "APRĒĶINI: 7 − 4 = ?", simbols: "➖", varianti: ["3", "2", "4"], pareiza: "3" },
                    { limenis: 3, jautajums: "APRĒĶINI: 14 − 5 = ?", simbols: "➖", varianti: ["9", "8", "10", "7"], pareiza: "9" },
                    { limenis: 3, jautajums: "APRĒĶINI: 16 − 7 = ?", simbols: "➖", varianti: ["9", "8", "10", "11"], pareiza: "9" },
                    { limenis: 3, jautajums: "APRĒĶINI: 18 − 6 = ?", simbols: "➖", varianti: ["12", "11", "13", "10"], pareiza: "12" },
                    { limenis: 3, jautajums: "APRĒĶINI: 20 − 8 = ?", simbols: "➖", varianti: ["12", "11", "13", "14"], pareiza: "12" }
                ]
            },
            {
                id: "veikals_pulkstenis",
                nosaukums: "Veikals un pulkstenis",
                ikona: "💶",
                apraksts: "Naudas aprēķini un pulkstenis (12 uzdevumi)",
                uzdevumi: [
                    { limenis: 1, jautajums: "CIK JĀMAKSĀ KOPĀ? (1 € + 2 €)", simbols: "🍎 1€ + 🍌 2€", varianti: ["3 €", "2 €"], pareiza: "3 €" },
                    { limenis: 1, jautajums: "CIK PALIKS PĀRI? (5 € − 2 €)", simbols: "💶 5€ − 🍨 2€", varianti: ["3 €", "4 €"], pareiza: "3 €" },
                    { limenis: 1, jautajums: "CIK RĀDA PULKSTENIS?", simbols: "🕒", varianti: ["3:00", "6:00"], pareiza: "3:00" },
                    { limenis: 1, jautajums: "CIK RĀDA PULKSTENIS?", simbols: "🕕", varianti: ["6:00", "12:00"], pareiza: "6:00" },
                    { limenis: 2, jautajums: "CIK JĀMAKSĀ KOPĀ? (3 € + 2 € + 4 €)", simbols: "🛒", varianti: ["9 €", "8 €", "10 €"], pareiza: "9 €" },
                    { limenis: 2, jautajums: "CIK JĀSAŅEM ATLIKUMS? (10 € − 7 €)", simbols: "💶", varianti: ["3 €", "2 €", "4 €"], pareiza: "3 €" },
                    { limenis: 2, jautajums: "CIK RĀDA PULKSTENIS?", simbols: "🕘", varianti: ["9:00", "3:00", "12:00"], pareiza: "9:00" },
                    { limenis: 2, jautajums: "CIK RĀDA PULKSTENIS?", simbols: "🕧", varianti: ["12:30", "6:00", "12:00"], pareiza: "12:30" },
                    { limenis: 3, jautajums: "CIK JĀMAKSĀ KOPĀ? (8 € + 4 €)", simbols: "📚 8€ + 🖊️ 4€", varianti: ["12 €", "11 €", "13 €", "10 €"], pareiza: "12 €" },
                    { limenis: 3, jautajums: "CIK PALIKS PĀRI? (20 € − 14 €)", simbols: "🎒 14€", varianti: ["6 €", "5 €", "7 €", "8 €"], pareiza: "6 €" },
                    { limenis: 3, jautajums: "CIKOS STUNDA BEIDZAS? (10:00 + 40 min)", simbols: "🏫", varianti: ["10:40", "10:30", "11:00", "10:20"], pareiza: "10:40" },
                    { limenis: 3, jautajums: "CIK MINŪŠU IR 1 STUNDĀ?", simbols: "⏰", varianti: ["60", "30", "100", "24"], pareiza: "60" }
                ]
            }
        ]
    };
}
