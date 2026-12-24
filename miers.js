const MIERA_VINGRINAJUMI = [
    { id: "smiltis", ikona: "⏳", nosaukums: "Smilšu pulkstenis" },
    { id: "makonis", ikona: "☁️", nosaukums: "Mākonis" },
    { id: "linija",  ikona: "➖", nosaukums: "Mierīgā līnija" },
    { id: "udens",   ikona: "💧", nosaukums: "Ūdens lāses" },
    { id: "lampa",   ikona: "🫧", nosaukums: "Krāsu lampa" }
];

let peaceAnimFrame = null;
let peaceStartTime = 0;
let peaceDurationMs = 60000;
let peaceRemSec = 60;
let currentPeaceType = "smiltis";

function ensurePeaceCanvas() {
    let canvas = document.getElementById('peaceVisualCanvas');
    if (!canvas) {
        const iconEl = document.getElementById('peaceIcon');
        const descEl = document.getElementById('peaceDesc');
        if (iconEl) iconEl.style.display = 'none';
        if (descEl) descEl.style.display = 'none';

        canvas = document.createElement('canvas');
        canvas.id = 'peaceVisualCanvas';
        canvas.width = 760;
        canvas.height = 380;
        canvas.style.borderRadius = '28px';
        canvas.style.background = 'rgba(255, 255, 255, 0.08)';
        canvas.style.border = '3px solid rgba(255, 255, 255, 0.2)';
        canvas.style.marginBottom = '14px';
        canvas.style.maxWidth = '92vw';
        canvas.style.maxHeight = '48vh';

        const titleEl = document.getElementById('peaceTitle');
        titleEl.parentNode.insertBefore(canvas, titleEl);
    }
    return canvas;
}

window.randomPeaceExercise = function() {
    let idx;
    do {
        idx = Math.floor(Math.random() * MIERA_VINGRINAJUMI.length);
    } while (idx === lastPeaceIdx && MIERA_VINGRINAJUMI.length > 1);
    lastPeaceIdx = idx;

    const ex = MIERA_VINGRINAJUMI[idx];
    currentPeaceType = ex.id;
    document.getElementById('peaceTitle').innerText = ex.ikona + " " + ex.nosaukums;
    ensurePeaceCanvas();
};

window.startPeaceTimer = function(seconds) {
    clearInterval(peaceInterval);
    peaceStartTime = performance.now();
    peaceDurationMs = seconds * 1000;
    peaceRemSec = seconds;

    const display = document.getElementById('peaceTimer');
    const update = () => {
        display.innerText = String(Math.floor(peaceRemSec / 60)).padStart(2, '0') + ':' + String(peaceRemSec % 60).padStart(2, '0');
    };
    update();

    peaceInterval = setInterval(() => {
        if (peaceRemSec > 0) {
            peaceRemSec--;
            update();
        } else {
            clearInterval(peaceInterval);
        }
    }, 1000);
};

window.openPeace = function() {
    window.randomPeaceExercise();
    document.getElementById('peaceModal').style.display = 'flex';
    window.startPeaceTimer(60);
    startPeaceVisualLoop();
};

window.closePeace = function() {
    clearInterval(peaceInterval);
    cancelAnimationFrame(peaceAnimFrame);
    document.getElementById('peaceModal').style.display = 'none';
};

function startPeaceVisualLoop() {
    cancelAnimationFrame(peaceAnimFrame);
    const canvas = ensurePeaceCanvas();
    const ctx = canvas.getContext('2d');

    const bubbles = Array.from({ length: 10 }, (_, i) => ({
        x: 90 + i * 64,
        y: 60 + (i * 37) % 250,
        r: 28 + (i % 4) * 12,
        vy: (i % 2 === 0 ? 0.45 : -0.45),
        hue: 180 + i * 22
    }));

    function draw(time) {
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Līgans, nepārtraukts aprēķins milisekundēs (bez lēcieniem pa sekundēm)
        const elapsed = Math.max(0, time - peaceStartTime);
        const ratio = peaceDurationMs > 0 ? Math.max(0, 1 - elapsed / peaceDurationMs) : 0;

        if (currentPeaceType === "smiltis") {
            const cx = w / 2, topY = 35, midY = h / 2, botY = h - 35, halfW = 110;
            ctx.strokeStyle = "#CBD5E1";
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(cx - halfW, topY); ctx.lineTo(cx + halfW, topY);
            ctx.lineTo(cx, midY); ctx.lineTo(cx + halfW, botY);
            ctx.lineTo(cx - halfW, botY); ctx.lineTo(cx, midY);
            ctx.closePath(); ctx.stroke();

            if (ratio > 0) {
                const sh = (midY - topY - 12) * ratio;
                const sw = halfW * ratio;
                ctx.fillStyle = "#FCD34D";
                ctx.beginPath();
                ctx.moveTo(cx - sw, midY - sh);
                ctx.lineTo(cx + sw, midY - sh);
                ctx.lineTo(cx, midY - 3);
                ctx.closePath(); ctx.fill();

                ctx.fillRect(cx - 2.5, midY, 5, botY - midY - 6);
            }

            const done = 1 - ratio;
            if (done > 0) {
                const bh = (botY - midY - 12) * done;
                const bw = halfW * (0.25 + 0.75 * done);
                ctx.fillStyle = "#F59E0B";
                ctx.beginPath();
                ctx.moveTo(cx - halfW + 6, botY - 3);
                ctx.lineTo(cx + halfW - 6, botY - 3);
                ctx.lineTo(cx + bw * 0.4, botY - bh);
                ctx.lineTo(cx - bw * 0.4, botY - bh);
                ctx.closePath(); ctx.fill();
            }

        } else if (currentPeaceType === "makonis") {
            const scale = 0.35 + 1.15 * ratio;
            const x = 140 + (w - 280) * (1 - ratio);
            const y = h / 2 + Math.sin(time / 1200) * 14;

            ctx.save();
            ctx.translate(x, y);
            ctx.scale(scale, scale);
            ctx.fillStyle = "rgba(224, 242, 254, 0.92)";
            ctx.beginPath();
            ctx.arc(0, 0, 52, 0, Math.PI * 2);
            ctx.arc(-46, 14, 38, 0, Math.PI * 2);
            ctx.arc(50, 14, 42, 0, Math.PI * 2);
            ctx.arc(0, 22, 44, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

        } else if (currentPeaceType === "linija") {
            const pad = 60;
            const maxW = w - pad * 2;
            const curW = maxW * ratio;

            ctx.fillStyle = "rgba(255,255,255,0.16)";
            ctx.beginPath();
            ctx.roundRect(pad, h / 2 - 26, maxW, 52, 26);
            ctx.fill();

            if (curW > 4) {
                ctx.fillStyle = "#6EE7B7";
                ctx.beginPath();
                ctx.roundRect(pad, h / 2 - 26, curW, 52, 26);
                ctx.fill();
            }

        } else if (currentPeaceType === "udens") {
            const cycle = (time % 3200) / 3200;
            const cx = w / 2, poolY = h * 0.68;

            if (cycle < 0.28) {
                const dropY = 40 + (poolY - 40) * (cycle / 0.28);
                ctx.fillStyle = "#7DD3FC";
                ctx.beginPath();
                ctx.arc(cx, dropY, 13, 0, Math.PI * 2);
                ctx.fill();
            } else {
                const rProg = (cycle - 0.28) / 0.72;
                [0, 0.25].forEach(offset => {
                    const p = rProg - offset;
                    if (p > 0 && p < 1) {
                        ctx.strokeStyle = `rgba(125, 211, 252, ${1 - p})`;
                        ctx.lineWidth = 5;
                        ctx.beginPath();
                        ctx.ellipse(cx, poolY, 25 + p * 240, 10 + p * 72, 0, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                });
            }

        } else if (currentPeaceType === "lampa") {
            bubbles.forEach(b => {
                b.y += b.vy;
                if (b.y < b.r + 20 || b.y > h - b.r - 20) b.vy *= -1;
                b.hue = (b.hue + 0.15) % 360;

                ctx.fillStyle = `hsla(${b.hue}, 75%, 70%, 0.7)`;
                ctx.beginPath();
                ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        peaceAnimFrame = requestAnimationFrame(draw);
    }

    peaceAnimFrame = requestAnimationFrame(draw);
}
