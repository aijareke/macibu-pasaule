// PALĪGRĪKI: Kalkulators, Izvelkamie skaitīšanas punkti un Rakstāmrīki (zīmēšanas tāfele)

let calcExpr = "";
let pulledCount = 0;
let currentDotColor = "red";
let isDrawing = false;
let isEraser = false;

function openToolTab(tabName) {
    const drawer = document.getElementById('toolsDrawer');
    const panels = ['panelCalc', 'panelDots', 'panelDraw'];
    const target = document.getElementById('panel' + tabName);
    
    const wasVisible = (drawer.style.display === 'block' && target.style.display === 'block');
    panels.forEach(p => document.getElementById(p).style.display = 'none');
    
    if (wasVisible) {
        drawer.style.display = 'none';
    } else {
        drawer.style.cssText = "display:block; position:fixed; right:24px; top:100px; z-index:950; background:#FFFFFF; border:3px solid #94A3B8; border-radius:22px; padding:16px 20px; box-shadow:0 12px 32px rgba(15,23,42,0.18); width:390px; max-width:92vw;";
        target.style.display = 'block';
        if (tabName === 'Draw') resizeDrawCanvas();
    }
}

function closeAllTools() {
    document.getElementById('toolsDrawer').style.display = 'none';
}

// 1. KALKULATORS
function calcPress(val) {
    const disp = document.getElementById('calcDisplay');
    if (val === 'C') {
        calcExpr = "";
        disp.innerText = "0";
    } else if (val === 'DEL') {
        calcExpr = calcExpr.slice(0, -1);
        disp.innerText = calcExpr || "0";
    } else if (val === '=') {
        try {
            const res = Function('"use strict";return (' + calcExpr + ')')();
            calcExpr = String(Number.isFinite(res) ? Math.round(res * 100) / 100 : 0);
            disp.innerText = calcExpr;
        } catch (e) {
            disp.innerText = "Kļūda";
            calcExpr = "";
        }
    } else {
        calcExpr += val;
        disp.innerText = calcExpr;
    }
}

// 2. SKAITĪŠANAS PUNKTI (Izvilkšana no kopīgās kastes)
function setDotTone(tone) {
    currentDotColor = tone;
    const btnRed = document.querySelector('button[onclick="setDotTone(\'red\')"]');
    const btnBlue = document.querySelector('button[onclick="setDotTone(\'blue\')"]');
    if (btnRed) btnRed.style.transform = (tone === 'red') ? 'scale(1.2)' : 'scale(1)';
    if (btnBlue) btnBlue.style.transform = (tone === 'blue') ? 'scale(1.2)' : 'scale(1)';
}

function pullNewDot() {
    const area = document.getElementById('pulledDotsArea');
    const dot = document.createElement('div');
    dot.style.width = '44px';
    dot.style.height = '44px';
    dot.style.borderRadius = '50%';
    dot.style.cursor = 'pointer';
    dot.style.background = (currentDotColor === 'red') ? '#EF4444' : '#3B82F6';
    dot.style.border = (currentDotColor === 'red') ? '3px solid #991B1B' : '3px solid #1E40AF';
    dot.title = "Uzklikšķini, lai noņemtu";
    dot.onclick = () => {
        dot.remove();
        pulledCount--;
        document.getElementById('pulledCounter').innerText = pulledCount;
    };
    area.appendChild(dot);
    pulledCount++;
    document.getElementById('pulledCounter').innerText = pulledCount;
}

function clearPulledDots() {
    document.getElementById('pulledDotsArea').innerHTML = '';
    pulledCount = 0;
    document.getElementById('pulledCounter').innerText = "0";
}

// 3. RAKSTĀMRĪKI (Zīmēšana un dzēšgumija)
function initDrawBoard() {
    const canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const start = (e) => {
        isDrawing = true;
        const pos = getPos(e);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        e.preventDefault();
    };

    const move = (e) => {
        if (!isDrawing) return;
        const pos = getPos(e);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (isEraser) {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.lineWidth = 28;
        } else {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = '#1E293B';
            ctx.lineWidth = 5;
        }
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        e.preventDefault();
    };

    const end = () => { isDrawing = false; };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', move);
    window.addEventListener('mouseup', end);
    canvas.addEventListener('touchstart', start, { passive: false });
    canvas.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
}

ffunction resizeDrawCanvas() {
    const canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    canvas.width = canvas.parentElement.clientWidth - 20;
    canvas.height = 280;
}
function setDrawMode(eraserMode) {
    isEraser = eraserMode;
    document.getElementById('btnPenMode').style.background = !eraserMode ? '#DBEAFE' : '#F8FAFC';
    document.getElementById('btnEraserMode').style.background = eraserMode ? '#DBEAFE' : '#F8FAFC';
}

function clearDrawCanvas() {
    const canvas = document.getElementById('drawCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

window.addEventListener('DOMContentLoaded', initDrawBoard);
