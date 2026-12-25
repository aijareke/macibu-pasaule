function initFallingDropsCanvas() {
  const c = document.getElementById("ripples-canvas");
  if (!c) return;
  const ctx = c.getContext("2d");
  const ripples = [];
  let drop = { x: c.width / 2, y: 20, targetY: 225, vy: 3.2, active: true };

  function drawDrops() {
    if (!document.getElementById("ripples-canvas")) return;
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(2, 132, 199, 0.08)";
    ctx.fillRect(0, 175, c.width, c.height - 175);

    if (!reducedMotion && !timerPaused) {
      if (drop.active) {
        drop.y += drop.vy; drop.vy += 0.14;
        if (drop.y >= drop.targetY) {
          drop.active = false;
          playWaterDropSound();
          ripples.push({ x: drop.x, y: drop.targetY, r: 6, alpha: 0.85 });
          setTimeout(() => ripples.push({ x: drop.x, y: drop.targetY, r: 6, alpha: 0.65 }), 280);
          setTimeout(() => { drop = { x: 140 + Math.random() * (c.width - 280), y: 15, targetY: 195 + Math.random() * 95, vy: 3.0, active: true }; }, 1900);
        }
      }
      ripples.forEach(rp => { rp.r += 1.15; rp.alpha -= 0.0055; });
    }

    if (drop.active) {
      ctx.fillStyle = "#0284c7";
      ctx.beginPath(); ctx.moveTo(drop.x, drop.y - 14);
      ctx.quadraticCurveTo(drop.x + 11, drop.y + 4, drop.x, drop.y + 10);
      ctx.quadraticCurveTo(drop.x - 11, drop.y + 4, drop.x, drop.y - 14); ctx.fill();
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      if (rp.alpha <= 0) { ripples.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(2, 132, 199, ${rp.alpha})`; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(rp.x, rp.y, rp.r * 2.2, rp.r * 0.72, 0, 0, Math.PI * 2); ctx.stroke();
    }
    requestAnimationFrame(drawDrops);
  }
  requestAnimationFrame(drawDrops);
}
