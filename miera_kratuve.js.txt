const CATEGORIES = [
  { id: "breath", label: "Elpošanas brīdis", icon: "🌬️" },
  { id: "sound",  label: "Skaņu pasaule", icon: "🎵" },
  { id: "gaze",   label: "Vērošanas brīdis", icon: "👀" },
  { id: "touch",  label: "Kustības un pieskārieni", icon: "🤲" },
  { id: "quiet",  label: "Mirklis sev", icon: "🌿" }
];

const ACTIVITIES = [
  // 1. ELPOŠANAS BRĪDIS (4)
  { id: "b1", cat: "breath", title: "Lielais un mazais aplis", desc: "Paskaties, kā aplis kļūst lielāks un mazāks.", icon: "🟢", bg: "#e8f2ec", kind: "breath", sound: "waves" },
  { id: "b2", cat: "breath", title: "Zelta burbulis", desc: "Skaties, kā burbulis lēni paceļas un nolaižas.", icon: "🟡", bg: "#faf3e0", kind: "bubble", sound: "bell" },
  { id: "b3", cat: "breath", title: "Lidojošā sniegpārsliņa", desc: "Skaties, kā sniegpārsliņa lēni krīt.", icon: "❄️", bg: "#eaf2f7", kind: "snow", sound: "wind" },
  { id: "b4", cat: "breath", title: "Vieglā pūciņa", desc: "Pūciņa lēni peld gaisā. Vari tai sekot ar acīm.", icon: "🪶", bg: "#f2f5f3", kind: "feather", sound: "wind" },

  // 2. SKAŅU PASAULE (6)
  { id: "s1", cat: "sound", title: "Lietus lāses", desc: "Ieklausies, kā līst lietus.", icon: "🌧️", bg: "#dfe9f2", kind: "rain", sound: "rain" },
  { id: "s2", cat: "sound", title: "Meža skaņas", desc: "Ieklausies vēja un lapu skaņās.", icon: "🍃", bg: "#e3eee8", kind: "wind", sound: "wind" },
  { id: "s3", cat: "sound", title: "Jūras viļņi", desc: "Ieklausies, kā viļņi šalc.", icon: "🌊", bg: "#dcebf2", kind: "waves", sound: "waves" },
  { id: "s4", cat: "sound", title: "Mazais zvaniņš", desc: "Klausies zvaniņa skaņu, līdz tā apklust.", icon: "🔔", bg: "#f8f0dc", kind: "bell", sound: "bell" },
  { id: "s5", cat: "sound", title: "Kamīna uguns", desc: "Ieklausies, kā sprakšķ uguns.", icon: "🔥", bg: "#f7ebe2", kind: "fire", sound: "fire" },
  { id: "s6", cat: "sound", title: "Vasaras vakars", desc: "Ieklausies sienāžu dziesmās.", icon: "🦗", bg: "#e7efe6", kind: "crickets", sound: "crickets" },

  // 3. VĒROŠANAS BRĪDIS (7)
  { id: "v1", cat: "gaze", title: "Mākoņa ceļš", desc: "Skaties, kā mākonis peld pa debesīm.", icon: "☁️", bg: "#eef1f7", kind: "cloud", sound: "wind" },
  { id: "v2", cat: "gaze", title: "Krāsu dejas", desc: "Skaties, kā krāsas lēni mainās.", icon: "🎨", bg: "#efeef7", kind: "blobs", sound: "waves" },
  { id: "v3", cat: "gaze", title: "Zvaigžņu mirdzums", desc: "Skaties, kā pa vienai iemirdzas zvaigznes.", icon: "✨", bg: "#1e2536", dark: true, kind: "stars", sound: "bell" },
  { id: "v4", cat: "gaze", title: "Ūdens apļi", desc: "Skaties, kā ūdenī rodas apļi.", icon: "💧", bg: "#e7f2f7", kind: "ripples", sound: "waves" },
  { id: "v5", cat: "gaze", title: "Mēness ceļš", desc: "Seko mēnesim ar acīm.", icon: "🌙", bg: "#1b2233", dark: true, kind: "moon", sound: "bell" },
  { id: "v6", cat: "gaze", title: "Šūpojošie zari", desc: "Skaties, kā zari lēni šūpojas.", icon: "🌿", bg: "#e8f0eb", kind: "tree", sound: "wind" },
  { id: "v7", cat: "gaze", title: "Burbuļu vērošana", desc: "Skaties, kā burbuļi lido un pazūd.", icon: "🫧", bg: "#e8f3f8", kind: "bubbles_up", sound: "waves" },

  // 4. KUSTĪBAS UN PIESKĀRIENI (7)
  { id: "t1", cat: "touch", title: "Siltās plaukstas", desc: "Saberzē plaukstas kopā un sajūti siltumu.", icon: "🤲", bg: "#f9ece2", kind: "hands_warm", sound: "none" },
  { id: "t2", cat: "touch", title: "Pēdas uz grīdas", desc: "Sajūti, kā pēdas balstās pret grīdu.", icon: "👣", bg: "#ecebe6", kind: "feet_ground", sound: "none" },
  { id: "t3", cat: "touch", title: "Sajūtu bumbiņa", desc: "Pieskaries bumbiņai, lēnām saspied un atlaid.", icon: "🟠", bg: "#f5efe1", kind: "squeeze_ball", sound: "none" },
  { id: "t4", cat: "touch", title: "Pirksta ceļš", desc: "Velc pirkstu pa līkumoto ceļu.", icon: "〰️", bg: "#eef4f0", kind: "finger_path", sound: "none" },
  { id: "t5", cat: "touch", title: "Rīsi un pupas", desc: "Velc rīsus un pupas pareizajos traukos.", icon: "🥣", bg: "#f4efe5", kind: "sort_game", sound: "none" },
  { id: "t6", cat: "touch", title: "Roku vilnis", desc: "Lēni pacel rokas un nolaid.", icon: "🌊", bg: "#e6f0f4", kind: "arm_wave", sound: "waves" },
  { id: "t7", cat: "touch", title: "Pirkstu lietus", desc: "Viegli pieskaries ekrānam un vēro apļus.", icon: "💧", bg: "#e7f2f7", kind: "touch_ripples", sound: "waves" },

  // 5. MIRKLIS SEV (4)
  { id: "q1", cat: "quiet", title: "Smilšu pulkstenis", desc: "Skaties, kā smiltis lēni birst lejup.", icon: "⏳", bg: "#f4efe2", kind: "hourglass", sound: "none" },
  { id: "q2", cat: "quiet", title: "Krāsu pārejas", desc: "Skaties, kā viena krāsa lēni pāriet citā.", icon: "🌈", bg: "#eaf2ef", kind: "color_fade", sound: "waves" },
  { id: "q3", cat: "quiet", title: "Vieglā spalviņa", desc: "Skaties, kā spalviņa lēni šūpojas.", icon: "🪶", bg: "#eef0f4", kind: "feather", sound: "wind" },
  { id: "q4", cat: "quiet", title: "Klusais brīdis", desc: "Vari vienkārši atpūsties.", icon: "🌿", bg: "#f3f1ea", kind: "still_rest", sound: "none" }
];
let activeCategory = "breath";
let currentActivity = ACTIVITIES[0];
let noTextMode = false;
let highContrastMode = false;
let reducedMotion = false;

/* SKAŅA UN SKAĻUMS */
let audioCtx = null;
let soundEnabled = false;
let soundVolume = 0.6;
let currentSoundType = "none";
let activeAudioCleanup = null;
let bellLoopTimer = null;

function ensureAudio() {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  } catch (e) {}
}

function setVolume(val) {
  soundVolume = Math.max(0, Math.min(1, parseFloat(val) || 0));
  if (soundEnabled && currentSoundType !== "none") {
    startAmbientSound(currentSoundType);
  }
}

function updateSoundButton() {
  const btn = document.getElementById("sound-toggle-btn");
  if (!btn) return;
  btn.classList.toggle("on", soundEnabled);
  btn.textContent = soundEnabled ? "🔊 Skaņa: Iesl." : "🔇 Skaņa: Izsl.";
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) {
    ensureAudio();
    startAmbientSound(currentSoundType);
  } else {
    stopAmbientSound();
  }
  updateSoundButton();
}

function stopAmbientSound() {
  clearTimeout(bellLoopTimer);
  bellLoopTimer = null;
  if (activeAudioCleanup) {
    try { activeAudioCleanup(); } catch (e) {}
    activeAudioCleanup = null;
  }
}

function playSingleBell() {
  if (!soundEnabled) return; // Ja skaņa izslēgta, zvaniņš neskan!
  ensureAudio();
  try {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const master = audioCtx.createGain();
    const peak = Math.max(0.001, 0.22 * soundVolume);
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(peak, now + 0.12);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);
    master.connect(audioCtx.destination);
    [220, 442, 661].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(idx === 0 ? 0.65 : 0.18 / (idx + 1), now);
      osc.connect(g); g.connect(master);
      osc.start(now); osc.stop(now + 6.8);
    });
  } catch (e) {}
}

function playSoftClick(freq = 480) {
  if (!soundEnabled) return;
  ensureAudio();
  try {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(Math.max(0.001, 0.08 * soundVolume), now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.16);
  } catch (e) {}
}

function startAmbientSound(type) {
  stopAmbientSound();
  if (!soundEnabled || !type || type === "none") return;
  ensureAudio();
  if (!audioCtx) return;

  if (type === "bell") {
    // Viens maigs zvaniņš un ilga pauze (16 sek.), lai bērns dzird izdzišanu
    playSingleBell();
    bellLoopTimer = setInterval(() => {
      if (soundEnabled && currentSoundType === "bell" && !timerPaused) playSingleBell();
    }, 16000);
    activeAudioCleanup = () => clearInterval(bellLoopTimer);
    return;
  }

  try {
    const bufferSize = audioCtx.sampleRate * 3;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= (type === "fire" && Math.random() < 0.003) ? 8.5 : 2.5;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer; src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const master = audioCtx.createGain();
    master.gain.setValueAtTime(Math.max(0.001, 0.18 * soundVolume), audioCtx.currentTime);

    if (type === "rain") { filter.type = "bandpass"; filter.frequency.value = 1400; filter.Q.value = 0.7; lfo.frequency.value = 0.3; lfoGain.gain.value = 220; }
    else if (type === "wind") { filter.type = "bandpass"; filter.frequency.value = 420; filter.Q.value = 2.0; lfo.frequency.value = 0.1; lfoGain.gain.value = 190; }
    else if (type === "fire") { filter.type = "lowpass"; filter.frequency.value = 680; lfo.frequency.value = 0.8; lfoGain.gain.value = 180; }
    else if (type === "crickets") { filter.type = "bandpass"; filter.frequency.value = 3600; filter.Q.value = 6.0; lfo.frequency.value = 3.2; lfoGain.gain.value = 600; }
    else { filter.type = "lowpass"; filter.frequency.value = 480; lfo.frequency.value = 0.13; lfoGain.gain.value = 300; }

    lfo.connect(lfoGain); lfoGain.connect(filter.frequency);
    src.connect(filter); filter.connect(master); master.connect(audioCtx.destination);
    src.start(); lfo.start();
    activeAudioCleanup = () => { try { src.stop(); lfo.stop(); } catch (e) {} };
  } catch (e) {}
}

/* TAIMERIS (ar atsevišķu Pauze / Turpināt un Sākt no jauna) */
let timerTotal = 0;
let timerRemainingMs = 0;
let timerLastTick = 0;
let timerPaused = false;
let timerRafId = null;

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function updateTimerButtons(activeSec) {
  [60, 120, 180].forEach(s => {
    const b = document.getElementById("tbtn-" + s);
    if (b) b.classList.toggle("active", activeSec === s);
  });
}

function startTimer(seconds) {
  cancelAnimationFrame(timerRafId);
  document.getElementById("end-transition").classList.remove("open");
  timerTotal = seconds;
  timerRemainingMs = seconds * 1000;
  timerPaused = false;
  timerLastTick = performance.now();

  const pBtn = document.getElementById("pause-btn");
  if (pBtn) pBtn.textContent = "Pauze";
  updateTimerButtons(seconds);
  document.getElementById("timer-display").textContent = formatTime(seconds);
  document.getElementById("progress-fill").style.width = "100%";

  if (soundEnabled && currentSoundType !== "none") startAmbientSound(currentSoundType);
  timerRafId = requestAnimationFrame(timerLoop);
}

function timerLoop(now) {
  if (timerTotal <= 0) return;
  if (!timerPaused) {
    const dt = now - timerLastTick;
    timerRemainingMs = Math.max(0, timerRemainingMs - dt);
    const ratio = timerRemainingMs / (timerTotal * 1000);
    document.getElementById("progress-fill").style.width = (ratio * 100) + "%";
    document.getElementById("timer-display").textContent = formatTime(timerRemainingMs / 1000);

    if (timerRemainingMs <= 0) {
      timerTotal = 0;
      stopAmbientSound();
      playSingleBell(); // Skan tikai tad, ja skaņa ieslēgta!
      document.getElementById("end-transition").classList.add("open");
      return;
    }
  }
  timerLastTick = now;
  timerRafId = requestAnimationFrame(timerLoop);
}

function togglePauseTimer() {
  if (timerTotal <= 0) return;
  timerPaused = !timerPaused;
  timerLastTick = performance.now();
  const pBtn = document.getElementById("pause-btn");
  if (pBtn) pBtn.textContent = timerPaused ? "Turpināt" : "Pauze";
  if (timerPaused) stopAmbientSound();
  else if (soundEnabled && currentSoundType !== "none") startAmbientSound(currentSoundType);
}

function resetTimer() {
  cancelAnimationFrame(timerRafId);
  timerTotal = 0;
  timerRemainingMs = 0;
  timerPaused = false;
  const pBtn = document.getElementById("pause-btn");
  if (pBtn) pBtn.textContent = "Pauze";
  document.getElementById("timer-display").textContent = "00:00";
  document.getElementById("progress-fill").style.width = "100%";
  updateTimerButtons(0);
}

function repeatActivity() {
  document.getElementById("end-transition").classList.remove("open");
  openActivityById(currentActivity.id);
}

/* VADĪBAS POGAS (Enkurs, Bez teksta, Kontrasts, Kustība) */
function openAnchor() {
  document.getElementById("anchor-overlay").classList.add("open");
  playSoftClick(528);
}
function closeAnchor() {
  document.getElementById("anchor-overlay").classList.remove("open");
  playSoftClick(440);
}

function toggleNoText() {
  noTextMode = !noTextMode;
  document.getElementById("top-no-text").classList.toggle("active-toggle", noTextMode);
  document.getElementById("act-no-text").classList.toggle("active-toggle", noTextMode);
  document.getElementById("act-center").classList.toggle("no-text", noTextMode);
}

function toggleContrast() {
  highContrastMode = !highContrastMode;
  document.body.classList.toggle("high-contrast", highContrastMode);
  document.getElementById("top-contrast").classList.toggle("active-toggle", highContrastMode);
  document.getElementById("act-contrast").classList.toggle("active-toggle", highContrastMode);
}

function toggleReducedMotion() {
  reducedMotion = !reducedMotion;
  const btn = document.getElementById("motion-btn");
  if (btn) {
    btn.classList.toggle("active-toggle", reducedMotion);
    btn.textContent = reducedMotion ? "🌿 Kustība: Apturēta" : "🌿 Kustība: Parasta";
  }
}

function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  } catch (e) {}
}

/* INTERAKTĪVĀS SPĒLES UN VIZUĀLĀS SCĒNAS */
let sceneRafId = null;
let bgRafId = null;

function stopAllMotion() {
  cancelAnimationFrame(sceneRafId);
  cancelAnimationFrame(bgRafId);
  const c = document.getElementById("bg-canvas");
  if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height);
}

/* 1. RĪSI UN PUPAS — īsta šķirošanas spēle ar vilkšanu */
function initSortGame(stage) {
  const grains = [
    { id: 1, type: "rice" }, { id: 2, type: "bean" }, { id: 3, type: "rice" },
    { id: 4, type: "bean" }, { id: 5, type: "rice" }, { id: 6, type: "bean" },
    { id: 7, type: "rice" }, { id: 8, type: "bean" }, { id: 9, type: "rice" },
    { id: 10, type: "bean" }
  ];
  let sorted = 0;
  stage.innerHTML = `
    <div style="width:min(92vw,760px);display:flex;flex-direction:column;align-items:center;gap:18px;">
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;width:100%;">
        <div id="drop-rice" style="background:rgba(255,255,255,0.9);border:3px dashed #94a3b8;border-radius:24px;padding:16px;min-height:130px;display:flex;flex-direction:column;align-items:center;gap:10px;">
          <div style="font-weight:800;font-size:1.2rem;">🍚 Rīsi (<span id="s-rice-cnt">0</span>/5)</div>
          <div id="bin-rice" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;"></div>
        </div>
        <div id="drop-bean" style="background:rgba(255,255,255,0.9);border:3px dashed #94a3b8;border-radius:24px;padding:16px;min-height:130px;display:flex;flex-direction:column;align-items:center;gap:10px;">
          <div style="font-weight:800;font-size:1.2rem;">🫘 Pupas (<span id="s-bean-cnt">0</span>/5)</div>
          <div id="bin-bean" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;"></div>
        </div>
      </div>
      <div id="sort-msg" style="font-size:1.15rem;font-weight:700;color:#4f7d63;min-height:28px;">Velc graudiņu uz pareizo trauku vai pieskaries tam!</div>
      <div id="bowl-area" style="width:min(88vw,480px);min-height:105px;border-radius:0 0 140px 140px;background:rgba(255,255,255,0.94);border:3px solid #cbd5e1;padding:18px 28px;display:flex;flex-wrap:wrap;gap:14px;justify-content:center;align-items:center;"></div>
    </div>
  `;

  const bowl = document.getElementById("bowl-area");
  let riceCnt = 0, beanCnt = 0;

  function placeGrain(el, type) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    el.remove();
    sorted++;
    playSoftClick(type === "rice" ? 560 : 320);
    const chip = document.createElement("span");
    chip.style.cssText = type === "rice"
      ? "width:28px;height:13px;border-radius:99px;background:#fffdf7;border:2px solid #94a3b8;display:inline-block;"
      : "width:24px;height:17px;border-radius:50%;background:#8c5a3c;border:2px solid #5e3822;display:inline-block;";
    document.getElementById(type === "rice" ? "bin-rice" : "bin-bean").appendChild(chip);
    if (type === "rice") { riceCnt++; document.getElementById("s-rice-cnt").textContent = riceCnt; }
    else { beanCnt++; document.getElementById("s-bean-cnt").textContent = beanCnt; }

    if (sorted === grains.length) {
      document.getElementById("sort-msg").textContent = "🌿 Lieliski! Visi graudiņi ir savās vietās.";
      bowl.innerHTML = `<button class="btn" type="button" onclick="initSortGame(document.getElementById('act-stage'))">↻ Sajaukt vēlreiz</button>`;
    }
  }

  grains.forEach(g => {
    const item = document.createElement("div");
    item.style.cssText = g.type === "rice"
      ? "width:38px;height:18px;border-radius:99px;background:#fffdf7;border:2.5px solid #64748b;cursor:grab;touch-action:none;box-shadow:0 3px 8px rgba(0,0,0,0.12);"
      : "width:32px;height:22px;border-radius:50%;background:#8c5a3c;border:2.5px solid #4a2c18;cursor:grab;touch-action:none;box-shadow:0 3px 8px rgba(0,0,0,0.12);";
    item.title = g.type === "rice" ? "Rīss" : "Pupa";

    let startX = 0, startY = 0, moved = false;
    item.onpointerdown = (e) => {
      e.preventDefault();
      item.setPointerCapture(e.pointerId);
      startX = e.clientX; startY = e.clientY; moved = false;
      item.style.zIndex = "50";
    };
    item.onpointermove = (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 8) moved = true;
      item.style.transform = `translate(${dx}px, ${dy}px) scale(1.15)`;
    };
    item.onpointerup = (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      item.releasePointerCapture(e.pointerId);
      item.style.transform = "";
      if (!moved) { placeGrain(item, g.type); return; }
      const targetBox = document.getElementById(g.type === "rice" ? "drop-rice" : "drop-bean").getBoundingClientRect();
      if (e.clientX >= targetBox.left - 30 && e.clientX <= targetBox.right + 30 && e.clientY >= targetBox.top - 30 && e.clientY <= targetBox.bottom + 30) {
        placeGrain(item, g.type);
      }
    };
    bowl.appendChild(item);
  });
}

/* 2. PIRKSTA CEĻŠ — bērns pats velk pirkstu pa līkumojošu ceļu */
function initFingerPath(stage) {
  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
      <canvas id="path-canvas" width="760" height="260" style="max-width:92vw;border-radius:24px;background:rgba(255,255,255,0.85);border:2px solid #cbd5e1;touch-action:none;cursor:pointer;"></canvas>
      <div id="path-status" style="font-size:1.1rem;font-weight:700;color:#4f7d63;">Pieskaries zaļajam aplim kreisajā pusē un lēnām ved pirkstu pa līniju!</div>
    </div>
  `;
  const c = document.getElementById("path-canvas");
  const ctx = c.getContext("2d");
  const pts = [];
  for (let x = 70; x <= 690; x += 10) {
    const t = (x - 70) / 620;
    const y = 130 + Math.sin(t * Math.PI * 2) * 65;
    pts.push({ x, y });
  }
  let maxIdx = 0, drawing = false;

  function renderPath() {
    ctx.clearRect(0, 0, c.width, c.height);
    // Fona taka
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 22; ctx.lineCap = "round";
    ctx.beginPath();
    pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
    ctx.stroke();

    // Noietais ceļš
    if (maxIdx > 0) {
      ctx.strokeStyle = "#4f7d63"; ctx.lineWidth = 22;
      ctx.beginPath();
      for (let i = 0; i <= maxIdx; i++) i === 0 ? ctx.moveTo(pts[i].x, pts[i].y) : ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();
    }

    // Beigu zvaigzne
    const end = pts[pts.length - 1];
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(end.x, end.y, 18, 0, Math.PI * 2); ctx.fill();

    // Aktīvais punkts
    const cur = pts[maxIdx];
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(cur.x, cur.y, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cur.x, cur.y, 7, 0, Math.PI * 2); ctx.fill();
  }

  function handleMove(e) {
    if (!drawing) return;
    const rect = c.getBoundingClientRect();
    const px = (e.clientX - rect.left) * (c.width / rect.width);
    const py = (e.clientY - rect.top) * (c.height / rect.height);
    for (let i = maxIdx; i < Math.min(pts.length, maxIdx + 8); i++) {
      if (Math.hypot(px - pts[i].x, py - pts[i].y) < 42) {
        maxIdx = i;
        if (maxIdx === pts.length - 1) {
          drawing = false;
          playSoftClick(580);
          document.getElementById("path-status").textContent = "🌿 Lieliski! Ceļš noiets līdz galam.";
          setTimeout(() => { maxIdx = 0; renderPath(); }, 2200);
        }
        renderPath();
        break;
      }
    }
  }

  c.onpointerdown = (e) => { drawing = true; c.setPointerCapture(e.pointerId); handleMove(e); };
  c.onpointermove = handleMove;
  c.onpointerup = () => { drawing = false; };
  renderPath();
}

/* 3. FONA DABAS ANIMĀCIJAS (Lietus, Sniegs, Vējš, Viļņi, Burbuļi) */
function startBgCanvas(mode) {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const items = Array.from({ length: mode === "bubbles_up" ? 22 : 55 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: mode === "bubbles_up" ? (14 + Math.random() * 24) : (3 + Math.random() * 5),
    sp: mode === "rain" ? (4 + Math.random() * 4) : (0.7 + Math.random() * 1.1),
    ph: Math.random() * Math.PI * 2
  }));

  let t = 0;
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!reducedMotion && !timerPaused) t += 0.015;
    const move = (reducedMotion || timerPaused) ? 0 : 1;

    if (mode === "rain") {
      ctx.strokeStyle = "rgba(63, 124, 156, 0.36)"; ctx.lineWidth = 2; ctx.lineCap = "round";
      items.forEach(d => {
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2, d.y + 18); ctx.stroke();
        d.y += d.sp * move;
        if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * canvas.width; }
      });
    } else if (mode === "snow") {
      ctx.fillStyle = "rgba(90, 135, 168, 0.45)";
      items.forEach(f => {
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
        f.y += f.sp * move; f.x += Math.sin(t + f.ph) * 0.6 * move;
        if (f.y > canvas.height + 10) { f.y = -10; f.x = Math.random() * canvas.width; }
      });
    } else if (mode === "wind") {
      ctx.fillStyle = "rgba(79, 125, 99, 0.42)";
      items.slice(0, 22).forEach(l => {
        ctx.save(); ctx.translate(l.x, l.y); ctx.rotate(Math.sin(t + l.ph) * 0.7);
        ctx.beginPath(); ctx.ellipse(0, 0, 11, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        l.x += 1.5 * move; l.y += Math.sin(t + l.ph) * 0.8 * move;
        if (l.x > canvas.width + 20) { l.x = -20; l.y = Math.random() * canvas.height; }
      });
    } else if (mode === "waves") {
      for (let i = 0; i < 4; i++) {
        const baseY = canvas.height * (0.55 + i * 0.1);
        ctx.fillStyle = i % 2 === 0 ? "rgba(63, 124, 156, 0.14)" : "rgba(127, 179, 204, 0.18)";
        ctx.beginPath(); ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 28) ctx.lineTo(x, baseY + Math.sin(x * 0.007 + t + i) * 22);
        ctx.lineTo(canvas.width, canvas.height); ctx.closePath(); ctx.fill();
      }
    } else if (mode === "bubbles_up") {
      items.forEach(b => {
        ctx.strokeStyle = "rgba(63, 124, 156, 0.45)"; ctx.lineWidth = 2.5;
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        b.y -= b.sp * move; b.x += Math.sin(t + b.ph) * 0.5 * move;
        if (b.y < -40) { b.y = canvas.height + 40; b.x = Math.random() * canvas.width; }
      });
    }
    bgRafId = requestAnimationFrame(loop);
  }
  bgRafId = requestAnimationFrame(loop);
}

/* 4. AKTIVITĀTES ATVĒRŠANA UN AIZVĒRŠANA */
function openActivityById(id) {
  const act = ACTIVITIES.find(a => a.id === id) || ACTIVITIES[0];
  currentActivity = act;
  currentSoundType = act.sound || "none";
  resetTimer();
  stopAllMotion();
  stopAmbientSound();

  const view = document.getElementById("activity-view");
  view.classList.toggle("dark-mode", !!act.dark);
  view.style.background = act.bg;
  view.style.color = act.dark ? "#f5f7fa" : "var(--ink)";

  document.getElementById("act-title").textContent = act.title;
  document.getElementById("act-instruction").textContent = act.desc;
  document.getElementById("act-center").classList.toggle("no-text", noTextMode);
  document.getElementById("end-transition").classList.remove("open");

  const stage = document.getElementById("act-stage");
  stage.innerHTML = "";

  if (["rain", "snow", "wind", "waves", "bubbles_up"].includes(act.kind)) startBgCanvas(act.kind);

  if (act.kind === "sort_game") {
    initSortGame(stage);
  } else if (act.kind === "finger_path") {
    initFingerPath(stage);
  } else if (act.kind === "squeeze_ball") {
    stage.innerHTML = `<div id="sq-ball" style="width:210px;height:210px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #fed7aa, #ea580c);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:1.3rem;cursor:pointer;transition:transform 0.35s ease;box-shadow:0 16px 40px rgba(234,88,12,0.35);touch-action:none;">Pieskaries un turi</div>`;
    const b = document.getElementById("sq-ball");
    b.onpointerdown = () => { b.style.transform = "scale(0.76)"; b.textContent = "Saspiežam..."; playSoftClick(340); };
    b.onpointerup = b.onpointerleave = () => { b.style.transform = "scale(1)"; b.textContent = "Pieskaries un turi"; };
  } else if (act.kind === "touch_ripples") {
    stage.innerHTML = `<div id="tap-pond" style="width:min(88vw,720px);height:min(44vh,300px);border-radius:28px;background:rgba(255,255,255,0.55);border:2px solid #bae6fd;position:relative;overflow:hidden;cursor:pointer;"></div>`;
    const pond = document.getElementById("tap-pond");
    pond.onpointerdown = (e) => {
      const rect = pond.getBoundingClientRect();
      const ring = document.createElement("div");
      ring.style.cssText = `position:absolute;left:${e.clientX - rect.left - 20}px;top:${e.clientY - rect.top - 20}px;width:40px;height:40px;border-radius:50%;border:3px solid #0284c7;pointer-events:none;transition:all 1.6s ease-out;opacity:0.9;`;
      pond.appendChild(ring);
      playSoftClick(520);
      requestAnimationFrame(() => { ring.style.transform = "scale(5.5)"; ring.style.opacity = "0"; });
      setTimeout(() => ring.remove(), 1700);
    };
  } else if (act.kind === "stars") {
    stage.innerHTML = `<div id="stars-wrap" style="display:flex;gap:28px;flex-wrap:wrap;justify-content:center;">${[0,1,2,3,4].map(() => `<span class="star-item" style="font-size:4.2rem;opacity:0.15;">⭐</span>`).join("")}</div>`;
  } else if (act.kind === "hourglass") {
    stage.innerHTML = `<canvas id="hg-canvas" width="260" height="280"></canvas>`;
  } else if (act.kind === "breath") {
    stage.innerHTML = `<div id="anim-obj" style="width:230px;height:230px;border-radius:50%;background:radial-gradient(circle, #b5dfc6, #4f7d63);display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.4rem;font-weight:800;box-shadow:0 0 50px rgba(79,125,99,0.3);"></div>`;
  } else if (act.kind === "bubble") {
    stage.innerHTML = `<div id="anim-obj" style="width:210px;height:210px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #fffbe8, #f0d27a, #c99733);box-shadow:0 18px 45px rgba(201,151,51,0.35);"></div>`;
  } else {
    stage.innerHTML = `<div id="anim-obj" style="font-size:6.5rem;">${act.icon}</div>`;
  }

  updateSoundButton();
  view.classList.add("open");
  startMainSceneLoop();
  if (soundEnabled && currentSoundType !== "none") startAmbientSound(currentSoundType);
}
function closeActivity() {
  resetTimer();
  stopAllMotion();
  stopAmbientSound();
  document.getElementById("end-transition").classList.remove("open");
  document.getElementById("activity-view").classList.remove("open");
}

function startMainSceneLoop() {
  let t = 0;
  function frame() {
    if (!reducedMotion && !timerPaused) t += 0.016;
    const obj = document.getElementById("anim-obj");
    const kind = currentActivity.kind;

    if (kind === "breath" && obj) {
      const cycle = (t % 11) / 11;
      const scale = cycle < 0.36 ? (0.78 + (cycle / 0.36) * 0.44) : (cycle < 0.46 ? 1.22 : (1.22 - ((cycle - 0.46) / 0.54) * 0.44));
      obj.style.transform = `scale(${scale})`;
      obj.textContent = cycle < 0.36 ? "Ieelpa" : (cycle < 0.46 ? "Pauze" : "Garā izelpa");
    } else if (kind === "bubble" && obj) {
      obj.style.transform = `translateY(${Math.sin(t * 0.6) * 35}px) scale(${0.92 + Math.sin(t * 0.6) * 0.14})`;
    } else if (kind === "feather" && obj) {
      obj.style.transform = `translate(${Math.sin(t * 0.7) * 55}px, ${Math.cos(t * 0.45) * 20}px) rotate(${Math.sin(t * 0.7) * 18}deg)`;
    } else if (kind === "cloud" && obj) {
      obj.style.transform = `translateX(${Math.sin(t * 0.25) * 140}px)`;
    } else if (kind === "moon" && obj) {
      const p = (Math.sin(t * 0.22) + 1) * 0.5;
      obj.style.transform = `translate(${-160 + p * 320}px, ${-Math.sin(p * Math.PI) * 55}px)`;
    } else if (kind === "tree" && obj) {
      obj.style.transform = `rotate(${Math.sin(t * 0.6) * 8}deg)`;
    } else if (kind === "arm_wave" && obj) {
      obj.style.transform = `translateY(${Math.sin(t * 0.55) * 38}px)`;
    } else if ((kind === "blobs" || kind === "color_fade")) {
      const hue = Math.round((t * 10) % 360);
      document.getElementById("activity-view").style.background = `hsl(${hue}, 38%, 90%)`;
    } else if (kind === "stars") {
      const stars = document.querySelectorAll("#stars-wrap .star-item");
      stars.forEach((st, i) => {
        let d = Math.abs(((t / 15) % 1) - (i + 0.5) / stars.length);
        if (d > 0.5) d = 1 - d;
        const g = Math.max(0, 1 - d * stars.length * 1.45);
        const sm = g * g * (3 - 2 * g);
        st.style.opacity = String(0.14 + sm * 0.86);
        st.style.transform = `scale(${0.85 + sm * 0.3})`;
      });
    } else if (kind === "hourglass") {
      const hc = document.getElementById("hg-canvas");
      if (hc) {
        const ctx = hc.getContext("2d");
        const ratio = timerTotal > 0 ? (timerRemainingMs / (timerTotal * 1000)) : (1 - ((t / 60) % 1));
        ctx.clearRect(0, 0, 260, 280);
        ctx.strokeStyle = "#78716c"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(55, 25); ctx.lineTo(205, 25); ctx.lineTo(130, 140); ctx.lineTo(205, 255); ctx.lineTo(55, 255); ctx.lineTo(130, 140); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#eab308";
        if (ratio > 0.02) {
          const hTop = 100 * ratio, wTop = 68 * ratio;
          ctx.beginPath(); ctx.moveTo(130 - wTop, 136 - hTop); ctx.lineTo(130 + wTop, 136 - hTop); ctx.lineTo(130, 136); ctx.closePath(); ctx.fill();
          ctx.fillRect(128.5, 140, 3, 110);
        }
        const done = 1 - ratio;
        if (done > 0.02) {
          const hBot = 100 * done, wBot = 68 * done;
          ctx.beginPath(); ctx.moveTo(62, 251); ctx.lineTo(198, 251); ctx.lineTo(130 + wBot * 0.4, 251 - hBot); ctx.lineTo(130 - wBot * 0.4, 251 - hBot); ctx.closePath(); ctx.fill();
        }
      }
    }
    sceneRafId = requestAnimationFrame(frame);
  }
  sceneRafId = requestAnimationFrame(frame);
}

/* 5. GALVENĀS IZVĒLNES UZZĪMĒŠANA */
function renderCategories() {
  document.getElementById("categories").innerHTML = CATEGORIES.map(c => `
    <button class="cat-btn ${c.id === activeCategory ? "active" : ""}" type="button" onclick="selectCategory('${c.id}')">
      <span>${c.icon}</span><span>${c.label}</span>
    </button>`).join("");
}

function selectCategory(id) {
  activeCategory = id;
  renderCategories();
  renderActivities();
}

function renderActivities() {
  const list = ACTIVITIES.filter(a => a.cat === activeCategory);
  document.getElementById("activities-grid").innerHTML = list.map((a, idx) => `
    <button class="card" type="button" onclick="openActivityById('${a.id}')">
      <div class="card-top"><div class="pecs-box">${a.icon}</div><span class="card-num">${String(idx + 1).padStart(2, "0")}</span></div>
      <div class="card-title">${a.title}</div>
      <div class="card-desc">${a.desc}</div>
    </button>`).join("");
}

renderCategories();
renderActivities();
