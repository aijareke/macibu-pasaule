let teacherHoldTimer = null;
let editingTaskIndex = null;
const TEACHER_PIN = "1234";

(function loadSavedKratuve() {
    try {
        const saved = localStorage.getItem('MACIBU_KRATUVE_DATA');
        if (saved && typeof KRATUVE !== 'undefined') {
            Object.assign(KRATUVE, JSON.parse(saved));
        }
    } catch (e) { console.warn(e); }
})();

function saveKratuveToBrowser() {
    try {
        localStorage.setItem('MACIBU_KRATUVE_DATA', JSON.stringify(KRATUVE));
    } catch (e) {
        alert("Uzmanību: Pārlūka atmiņa pilna. Nospied Saglabāt failā, lai nepazaudētu darbu!");
    }
}

function initTeacherButton() {
    const header = document.querySelector('header');
    if (!header || document.getElementById('teacherTriggerBtn')) return;

    const btn = document.createElement('button');
    btn.id = 'teacherTriggerBtn';
    btn.className = 'btn-ui';
    btn.style.cssText = 'padding:8px 14px; font-size:0.95rem; background:#F1F5F9;';
    btn.innerText = '👩‍🏫 Iestatījumi';

    const startHold = (e) => {
        e.preventDefault();
        btn.style.background = '#FDE68A';
        btn.innerText = '⏳...';
        teacherHoldTimer = setTimeout(() => {
            btn.style.background = '#F1F5F9';
            btn.innerText = '👩‍🏫 Iestatījumi';
            openTeacherModal();
        }, 3000);
    };

    const cancelHold = () => {
        clearTimeout(teacherHoldTimer);
        btn.style.background = '#F1F5F9';
        btn.innerText = '👩‍🏫 Iestatījumi';
    };

    btn.addEventListener('mousedown', startHold);
    btn.addEventListener('mouseup', cancelHold);
    btn.addEventListener('mouseleave', cancelHold);
    btn.addEventListener('touchstart', startHold, { passive: false });
    btn.addEventListener('touchend', cancelHold);

    btn.addEventListener('dblclick', () => {
        const code = prompt("Ievadi skolotāja kodu:");
        if (code === TEACHER_PIN) openTeacherModal();
    });

    header.appendChild(btn);
}

function openTeacherModal() {
    let modal = document.getElementById('teacherModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'teacherModal';
        modal.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.88); z-index:10000; display:flex; justify-content:center; align-items:center; padding:14px;';
        modal.innerHTML = [
            '<div style="background:#FFFFFF; width:100%; max-width:1000px; max-height:92vh; border-radius:24px; padding:22px; display:flex; flex-direction:column; gap:14px; overflow-y:auto;">',
            '<div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #E2E8F0; padding-bottom:10px; flex-wrap:wrap; gap:10px;">',
            '<div><h2 style="font-size:1.45rem;">👩‍🏫 Skolotāja darbnīca</h2>',
            '<span style="font-size:0.9rem; color:#475569;">Lai darbs būtu pieejams arī skolā, beigās spied <strong>Saglabāt failā</strong> un iekopē to savā mapē!</span></div>',
            '<button class="btn-ui" style="background:#FEE2E2;" onclick="document.getElementById(\'teacherModal\').style.display=\'none\'">✕ Aizvērt</button></div>',
            '<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; background:#F8FAFC; padding:12px; border-radius:14px; border:1px solid #CBD5E1;">',
            '<select id="tSubjSelect" onchange="tPopulateTopics()" style="padding:10px; font-size:1rem; border-radius:10px; font-weight:700;"></select>',
            '<select id="tTopicSelect" onchange="tResetForm(); tRenderTasks();" style="padding:10px; font-size:1rem; border-radius:10px; font-weight:700;"></select>',
            '<button class="btn-ui" style="background:#DCFCE7; border-color:#16A34A; margin-left:auto;" onclick="downloadUpdatedUzdevumi()">💾 Saglabāt failā (uzdevumi.js)</button></div>',
            '<div style="background:#FEFCE8; border:2px solid #FACC15; border-radius:16px; padding:12px;">',
            '<div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; margin-bottom:8px;">',
            '<strong>🔎 Vārdu un simbolu vārdnīca (1500+ formas):</strong>',
            '<input id="tDictSearch" oninput="tSearchDictionary()" placeholder="Raksti vārdu (piem. ābolu, skolā, lasa, buks)..." style="flex-grow:1; min-width:220px; padding:8px 12px; border-radius:10px; border:2px solid #EAB308; font-size:1rem;"></div>',
           '<label style="display:inline-flex; align-items:center; gap:6px; margin-bottom:8px; cursor:pointer; font-size:0.95rem;"><input type="checkbox" id="tIncludeSymbolChk"> Iekļaut simbolu, klikšķinot uz vārda</label>',
 '<div id="tDictResults" style="display:flex; flex-wrap:wrap; gap:6px; max-height:95px; overflow-y:auto; background:#FFF; padding:8px; border-radius:10px;"></div></div>',
            '<div style="background:#EFF6FF; border:2px solid #93C5FD; border-radius:16px; padding:14px;">',
            '<strong id="tFormTitle" style="display:block; margin-bottom:10px;">➕ Pievienot jaunu uzdevumu izvēlētajai tēmai:</strong>',
            '<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:10px;">',
            '<select id="tNewLevel" style="padding:10px; border-radius:10px; font-size:1rem;"><option value="1">1. līmenis ⭐</option><option value="2">2. līmenis ⭐⭐</option><option value="3">3. līmenis ⭐⭐⭐</option></select>',
            '<input id="tNewSymbol" placeholder="Simbols vai attēla adrese" style="padding:10px; border-radius:10px; font-size:1rem;">',
            '<input id="tNewQuestion" placeholder="Jautājums vai vārds..." style="padding:10px; border-radius:10px; font-size:1rem; grid-column:span 2;">',
            '<input id="tNewCorrect" placeholder="Pareizā atbilde" style="padding:10px; border-radius:10px; font-size:1rem; border:2px solid #16A34A;">',
            '<input id="tNewWrong" placeholder="Citi varianti (atdali ar komatu)" style="padding:10px; border-radius:10px; font-size:1rem; grid-column:span 2;"></div>',
            '<div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; margin-top:10px; padding-top:10px; border-top:1px dashed #93C5FD;">',
            '<label class="btn-ui" style="background:#FFF; cursor:pointer; padding:8px 14px; font-size:0.95rem;">📁 Attēls no datora<input type="file" accept="image/*" onchange="tUploadLocalImage(event)" style="display:none;"></label>',
            '<button type="button" class="btn-ui" style="background:#FFF; padding:8px 14px; font-size:0.95rem;" onclick="tSearchWebImage()">🌐 Meklēt attēlu internetā</button>',
            '<span id="tImgPreviewStatus" style="font-size:0.9rem; color:#1D4ED8; font-weight:700;"></span></div>',
            '<div style="display:flex; gap:10px; margin-top:12px; flex-wrap:wrap;">',
            '<button id="tSaveTaskBtn" class="btn-ui" style="background:#2563EB; color:#FFF;" onclick="tSaveTask()">✓ Pievienot uzdevumu</button>',
            '<button id="tCancelEditBtn" class="btn-ui" style="display:none; background:#E2E8F0;" onclick="tResetForm()">Atcelt labošanu</button></div></div>',
            '<div id="tTasksList" style="display:flex; flex-direction:column; gap:8px;"></div></div>'
        ].join('');
        document.body.appendChild(modal);
    }

    modal.style.display = 'flex';
    const subjSel = document.getElementById('tSubjSelect');
    subjSel.innerHTML = '';
    Object.keys(KRATUVE).forEach(k => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.innerText = KRATUVE[k].nosaukums;
        subjSel.appendChild(opt);
    });
    tPopulateTopics();
    tSearchDictionary();
}
function tSearchDictionary() {
    const resBox = document.getElementById('tDictResults');
    if (!resBox) return;
    if (typeof VARDU_UN_SIMBOLU_SARAKSTS === 'undefined') {
        resBox.innerHTML = '<span>Vārdnīcas fails simboli_baze.js nav atrasts.</span>';
        return;
    }

    const q = (document.getElementById('tDictSearch').value || '').trim().toLowerCase();
    resBox.innerHTML = '';
    let count = 0;

    for (const entry of VARDU_UN_SIMBOLU_SARAKSTS) {
        for (const word of entry.v) {
            if (!q || word.toLowerCase().includes(q)) {
                const chip = document.createElement('button');
                chip.type = 'button';
                chip.style.cssText = 'padding:5px 10px; border:1px solid #CBD5E1; border-radius:10px; background:#F8FAFC; cursor:pointer; font-size:1rem; display:flex; align-items:center; gap:6px;';
                chip.innerHTML = '<span style="font-size:1.3rem;">' + entry.s + '</span> <strong>' + word + '</strong>';
                chip.onclick = () => {
                    if (document.getElementById('tIncludeSymbolChk')?.checked) {
    document.getElementById('tNewSymbol').value = entry.s;
}

                    const corrInput = document.getElementById('tNewCorrect');
                    if (!corrInput.value) {
                        corrInput.value = word;
                    } else {
                        const wrongInput = document.getElementById('tNewWrong');
                        wrongInput.value = wrongInput.value ? (wrongInput.value + ", " + word) : word;
                    }
                };
                resBox.appendChild(chip);
                count++;
                if (count >= 45) return;
            }
        }
    }
}

function tUploadLocalImage(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const maxDim = 240;
            let w = img.width, h = img.height;
            if (w > h && w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
            else if (h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
            canvas.width = w;
            canvas.height = h;
            canvas.getContext('2d').drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
            document.getElementById('tNewSymbol').value = dataUrl;
            document.getElementById('tImgPreviewStatus').innerText = '✓ Attēls pievienots (' + file.name + ')';
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function tSearchWebImage() {
    const q = document.getElementById('tNewCorrect').value || document.getElementById('tDictSearch').value || 'ābols';
    const base = 'https://www.' + 'google' + '.com/search?tbm=isch&q=';
    window.open(base + encodeURIComponent(q), '_blank');
    alert("Atvērās Google attēlu meklēšana!\n1. Uzklikšķini ar labo peles pogu uz vēlamā attēla.\n2. Izvēlies 'Kopēt attēla adresi'.\n3. Ielīmē to lodziņā 'Simbols vai attēla adrese'.");
}

function tPopulateTopics() {
    const sKey = document.getElementById('tSubjSelect').value;
    const topSel = document.getElementById('tTopicSelect');
    topSel.innerHTML = '';
    KRATUVE[sKey].temas.forEach((t, idx) => {
        const opt = document.createElement('option');
        opt.value = idx;
        opt.innerText = t.nosaukums;
        topSel.appendChild(opt);
    });
    tResetForm();
    tRenderTasks();
}

function tResetForm() {
    editingTaskIndex = null;
    document.getElementById('tFormTitle').innerText = "➕ Pievienot jaunu uzdevumu izvēlētajai tēmai:";
    document.getElementById('tSaveTaskBtn').innerText = "✓ Pievienot uzdevumu";
    document.getElementById('tCancelEditBtn').style.display = "none";
    document.getElementById('tNewQuestion').value = '';
    document.getElementById('tNewCorrect').value = '';
    document.getElementById('tNewWrong').value = '';
    document.getElementById('tNewSymbol').value = '';
    document.getElementById('tImgPreviewStatus').innerText = '';
}

function tStartEdit(idx) {
    const sKey = document.getElementById('tSubjSelect').value;
    const tIdx = document.getElementById('tTopicSelect').value;
    const u = KRATUVE[sKey].temas[tIdx].uzdevumi[idx];

    editingTaskIndex = idx;
    document.getElementById('tFormTitle').innerText = '✏️ Labo uzdevumu #' + (idx + 1) + ':';
    document.getElementById('tSaveTaskBtn').innerText = "💾 Saglabāt labojumu";
    document.getElementById('tCancelEditBtn').style.display = "inline-flex";

    document.getElementById('tNewLevel').value = u.limenis || 1;
    document.getElementById('tNewSymbol').value = u.simbols || '';
    document.getElementById('tNewQuestion').value = u.jautajums || u.vards || '';
    document.getElementById('tNewCorrect').value = u.pareiza || u.burts || u.meklejamais || '';
    const wrongs = (u.varianti || []).filter(v => v !== u.pareiza);
    document.getElementById('tNewWrong').value = wrongs.join(', ');
    document.getElementById('tFormTitle').scrollIntoView({ behavior: 'smooth' });
}

function tRenderTasks() {
    const sKey = document.getElementById('tSubjSelect').value;
    const tIdx = document.getElementById('tTopicSelect').value;
    const topic = KRATUVE[sKey].temas[tIdx];
    const list = document.getElementById('tTasksList');
    list.innerHTML = '<strong>Esošie uzdevumi šajā tēmā (' + topic.uzdevumi.length + '):</strong>';

    topic.uzdevumi.forEach((u, idx) => {
        const row = document.createElement('div');
        row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; gap:10px; background:#F8FAFC; border:2px solid #CBD5E1; padding:10px 14px; border-radius:12px; flex-wrap:wrap;';
        const isImg = typeof u.simbols === 'string' && (u.simbols.startsWith('data:image') || u.simbols.startsWith('http'));
        const symPreview = isImg ? '🖼️ [Attēls]' : (u.simbols || '');
        const title = u.burts ? ('Burts: ' + u.burts + ' (' + u.vards + ')') : ('[' + u.limenis + '. līm.] ' + symPreview + ' ' + u.jautajums + ' → ✅ ' + (u.pareiza || u.meklejamais));

        const span = document.createElement('span');
        span.style.cssText = 'font-size:1rem; flex-grow:1;';
        span.innerText = title;
        row.appendChild(span);

        const btns = document.createElement('div');
        btns.style.cssText = 'display:flex; gap:8px;';

        if (!u.burts && !u.laukums) {
            const editBtn = document.createElement('button');
            editBtn.className = 'btn-ui';
            editBtn.style.cssText = 'padding:6px 12px; background:#FEF3C7; font-size:0.9rem;';
            editBtn.innerText = '✏️ Labot';
            editBtn.onclick = () => tStartEdit(idx);
            btns.appendChild(editBtn);
        }

        const delBtn = document.createElement('button');
        delBtn.className = 'btn-ui';
        delBtn.style.cssText = 'padding:6px 12px; background:#FEE2E2; font-size:0.9rem;';
        delBtn.innerText = '🗑 Dzēst';
        delBtn.onclick = () => {
            if (confirm("Vai tiešām dzēst šo uzdevumu?")) {
                topic.uzdevumi.splice(idx, 1);
                saveKratuveToBrowser();
                tRenderTasks();
            }
        };
        btns.appendChild(delBtn);
        row.appendChild(btns);
        list.appendChild(row);
    });
}

function tSaveTask() {
    const sKey = document.getElementById('tSubjSelect').value;
    const tIdx = document.getElementById('tTopicSelect').value;
    const topic = KRATUVE[sKey].temas[tIdx];

    const lvl = Number(document.getElementById('tNewLevel').value);
    const sym = document.getElementById('tNewSymbol').value.trim();
    const q = document.getElementById('tNewQuestion').value.trim();
    const corr = document.getElementById('tNewCorrect').value.trim();
    const wrongRaw = document.getElementById('tNewWrong').value.trim();

    if (!q || !corr) {
        alert("Lūdzu ieraksti gan jautājumu, gan pareizo atbildi!");
        return;
    }

    let taskObj;
    if (topic.tips === "saliec_vardu") {
        taskObj = { limenis: lvl, jautajums: q, simbols: sym, pareiza: corr.toUpperCase() };
    } else {
        const wrongs = wrongRaw ? wrongRaw.split(',').map(s => s.trim()).filter(Boolean) : ["Cita atbilde"];
        taskObj = { limenis: lvl, jautajums: q, simbols: sym, varianti: [corr, ...wrongs], pareiza: corr };
    }

    if (editingTaskIndex !== null) {
        topic.uzdevumi[editingTaskIndex] = taskObj;
    } else {
        topic.uzdevumi.push(taskObj);
    }

    saveKratuveToBrowser();
    tResetForm();
    tRenderTasks();
}

function downloadUpdatedUzdevumi() {
    const content = "const KRATUVE = " + JSON.stringify(KRATUVE, null, 4) + ";\n";
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "uzdevumi.js";
    a.click();
}

window.addEventListener('DOMContentLoaded', initTeacherButton);
