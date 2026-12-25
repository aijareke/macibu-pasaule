const CATEGORIES = [
  { id: "breath", label: "Elpošanas brīdis", icon: "🌬️" },
  { id: "sound",  label: "Skaņu pasaule", icon: "🎵" },
  { id: "gaze",   label: "Vērošanas brīdis", icon: "👀" },
  { id: "touch",  label: "Kustības un pieskārieni", icon: "🤲" },
  { id: "quiet",  label: "Mirklis sev", icon: "🌿" }
];

const ACTIVITIES = [
  // 1. ELPOŠANAS BRĪDIS (4)
  { id: "b1", cat: "breath", title: "Lielais un mazais aplis", desc: "Paskaties, kā aplis kļūst lielāks un mazāks.", icon: "🟢", bg: "#e8f2ec", kind: "breath", sound: "none" },
  { id: "b2", cat: "breath", title: "Zelta burbulis", desc: "Skaties, kā burbulis lēni paceļas un nolaižas.", icon: "🟡", bg: "#faf3e0", kind: "bubble", sound: "none" },
  { id: "b3", cat: "breath", title: "Lidojošā sniegpārsliņa", desc: "Skaties, kā sniegpārsliņa lēni krīt.", icon: "❄️", bg: "#eaf2f7", kind: "snow", sound: "none" },
  { id: "b4", cat: "breath", title: "Vieglā pūciņa", desc: "Pūciņa lēni peld gaisā. Vari tai sekot ar acīm.", icon: "🪶", bg: "#f2f5f3", kind: "feather", sound: "none" },

  // 2. SKAŅU PASAULE (6)
  { id: "s1", cat: "sound", title: "Lietus lāses", desc: "Ieklausies, kā līst lietus.", icon: "🌧️", bg: "#dfe9f2", kind: "rain", sound: "rain" },
  { id: "s2", cat: "sound", title: "Meža skaņas", desc: "Ieklausies vēja un lapu skaņās.", icon: "🍃", bg: "#e3eee8", kind: "wind", sound: "wind" },
  { id: "s3", cat: "sound", title: "Jūras viļņi", desc: "Ieklausies, kā viļņi šalc.", icon: "🌊", bg: "#dcebf2", kind: "waves", sound: "waves" },
  { id: "s4", cat: "sound", title: "Mazais zvaniņš", desc: "Klausies zvaniņa skaņu, līdz tā apklust.", icon: "🔔", bg: "#f8f0dc", kind: "bell", sound: "bell" },
  { id: "s5", cat: "sound", title: "Kamīna uguns", desc: "Ieklausies, kā sprakšķ uguns.", icon: "🔥", bg: "#f7ebe2", kind: "fire", sound: "fire" },
  { id: "s6", cat: "sound", title: "Vasaras vakars", desc: "Ieklausies sienāžu dziesmās.", icon: "🦗", bg: "#e7efe6", kind: "crickets", sound: "crickets" },

  // 3. VĒROŠANAS BRĪDIS (7)
  { id: "v1", cat: "gaze", title: "Mākoņa ceļš", desc: "Skaties, kā mākonis peld pa debesīm.", icon: "☁️", bg: "#eef1f7", kind: "cloud", sound: "none" },
  { id: "v2", cat: "gaze", title: "Krāsu dejas", desc: "Skaties, kā krāsas lēni mainās.", icon: "🎨", bg: "#efeef7", kind: "blobs", sound: "none" },
  { id: "v3", cat: "gaze", title: "Zvaigžņu mirdzums", desc: "Skaties, kā pa vienai iemirdzas zvaigznes.", icon: "✨", bg: "#1e2536", dark: true, kind: "stars", sound: "none" },
  { id: "v4", cat: "gaze", title: "Ūdens apļi", desc: "Skaties, kā ūdenī rodas apļi.", icon: "💧", bg: "#e7f2f7", kind: "ripples", sound: "water_drops" },
  { id: "v5", cat: "gaze", title: "Mēness ceļš", desc: "Seko mēnesim ar acīm.", icon: "🌙", bg: "#1b2233", dark: true, kind: "moon", sound: "none" },
  { id: "v6", cat: "gaze", title: "Šūpojošie zari", desc: "Skaties, kā zari lēni šūpojas.", icon: "🌿", bg: "#e8f0eb", kind: "tree", sound: "none" },
  { id: "v7", cat: "gaze", title: "Burbuļu vērošana", desc: "Skaties, kā burbuļi lido un pazūd.", icon: "🫧", bg: "#e8f3f8", kind: "bubbles_up", sound: "none" },

  // 4. KUSTĪBAS UN PIESKĀRIENI (7)
  { id: "t1", cat: "touch", title: "Siltās plaukstas", desc: "Saberzē plaukstas kopā un sajūti siltumu.", icon: "🤲", bg: "#f9ece2", kind: "hands_warm", sound: "none" },
  { id: "t2", cat: "touch", title: "Pēdas uz grīdas", desc: "Sajūti, kā pēdas balstās pret grīdu.", icon: "👣", bg: "#ecebe6", kind: "feet_ground", sound: "none" },
  { id: "t3", cat: "touch", title: "Sajūtu bumbiņa", desc: "Pieskaries bumbiņai, lēnām saspied un atlaid.", icon: "🟠", bg: "#f5efe1", kind: "squeeze_ball", sound: "none" },
  { id: "t4", cat: "touch", title: "Pirksta ceļš", desc: "Velc pirkstu pa līkumoto ceļu.", icon: "〰️", bg: "#eef4f0", kind: "finger_path", sound: "none" },
  { id: "t5", cat: "touch", title: "Rīsi un pupas", desc: "Velc rīsus un pupas pareizajos traukos.", icon: "🥣", bg: "#f4efe5", kind: "sort_game", sound: "none" },
  { id: "t6", cat: "touch", title: "Roku vilnis", desc: "Lēni pacel rokas un nolaid.", icon: "🌊", bg: "#e6f0f4", kind: "arm_wave", sound: "none" },
  { id: "t7", cat: "touch", title: "Pirkstu lietus", desc: "Viegli pieskaries ekrānam un vēro apļus.", icon: "💧", bg: "#e7f2f7", kind: "touch_ripples", sound: "water_drops" },
  { id: "t8", cat: "touch", title: "Bumbiņas ceļš", desc: "Seko ar acīm bumbiņai.", icon: "🏠", bg: "#eef6f0", kind: "ball_home", sound: "none" },
    { id: "t9", cat: "touch", title: "Krāsu apļi", desc: "Skaties, kā krāsainie apļi kļūst lielāki un pazūd.", icon: "🟣", bg: "#f4f0fa", kind: "pop_circles", sound: "none" },
  { id: "t10", cat: "touch", title: "Mirdzošā zvaigzne", desc: "Vēro košo zvaigzni uz tumšā fona.", icon: "🌟", bg: "#141926", dark: true, kind: "attention_beam", sound: "none" },
  { id: "t11", cat: "touch", title: "Krāsu uzplaiksnījums", desc: "Pieskaries ekrānam jebkurā vietā un vēro krāsu.", icon: "🌈", bg: "#1e2433", dark: true, kind: "touch_flash", sound: "none" },
  { id: "t12", cat: "touch", title: "Burvju simboli", desc: "Pieskaries ekrānam jebkurā vietā — parādīsies simbols.", icon: "🦋", bg: "#faf5eb", kind: "touch_symbol", sound: "none" },
  { id: "t13", cat: "touch", title: "Gaismas dzirksteles", desc: "Pieskaries vai pārvelc roku jebkur pa ekrānu.", icon: "✨", bg: "#181d2c", dark: true, kind: "touch_sparks", sound: "none" },

  // 5. MIRKLIS SEV (4)
  { id: "q1", cat: "quiet", title: "Smilšu pulkstenis", desc: "Skaties, kā smiltis lēni birst lejup.", icon: "⏳", bg: "#f4efe2", kind: "hourglass", sound: "none" },
  { id: "q2", cat: "quiet", title: "Krāsu pārejas", desc: "Skaties, kā viena krāsa lēni pāriet citā.", icon: "🌈", bg: "#eaf2ef", kind: "color_fade", sound: "none" },
  { id: "q3", cat: "quiet", title: "Vieglā spalviņa", desc: "Skaties, kā spalviņa lēni šūpojas.", icon: "🪶", bg: "#eef0f4", kind: "feather", sound: "none" },
  { id: "q4", cat: "quiet", title: "Klusais brīdis", desc: "Vari vienkārši atpūsties.", icon: "🌿", bg: "#f3f1ea", kind: "still_rest", sound: "none" }
];
let activeCategory = "breath";
let currentActivity = ACTIVITIES[0];
let noTextMode = false;
let highContrastMode = false;
let reducedMotion = false;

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
  if (soundEnabled && currentSoundType !== "none") startAmbientSound(currentSoundType);
}

function updateSoundButton() {
  const btn = document.getElementById("sound-toggle-btn");
  if (!btn) return;
  btn.classList.toggle("on", soundEnabled);
  btn.textContent = soundEnabled ? "🔊 Skaņa: Iesl." : "🔇 Skaņa: Izsl.";
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) { ensureAudio(); startAmbientSound(currentSoundType); }
  else stopAmbientSound();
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
  if (!soundEnabled) return;
  ensureAudio();
  try {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // Maigs C-E-G-C zvaniņu akords
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.42;
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      const peak = Math.max(0.001, (0.14 - idx * 0.015) * soundVolume);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(peak, start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 4.8);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(start); osc.stop(start + 5.0);
    });
  } catch (e) {}
}

function playWaterDropSound(pitchBoost = 1) {
  if (!soundEnabled) return;
  ensureAudio();
  try {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const baseFreq = (520 + Math.random() * 260) * pitchBoost;
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 0.085);
    const vol = Math.max(0.001, 0.14 * soundVolume);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(now); osc.stop(now + 0.18);
  } catch (e) {}
}

function playSoftClick(freq = 480) { playWaterDropSound(freq / 520); }

function startAmbientSound(type) {
  stopAmbientSound();
  if (!soundEnabled || !type || type === "none") return;
  ensureAudio();
  if (!audioCtx) return;

  if (type === "fire") {
    const fireInt = setInterval(() => {
      if (!soundEnabled || currentSoundType !== "fire" || timerPaused || !audioCtx) return;
      if (Math.random() > 0.6) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(900 + Math.random() * 1600, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.025);
      g.gain.setValueAtTime(Math.max(0.001, (0.09 + Math.random() * 0.14) * soundVolume), now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(now); osc.stop(now + 0.035);
    }, 220);
    activeAudioCleanup = () => clearInterval(fireInt);
    return;
  }

  if (type === "bell") {
    playSingleBell();
    bellLoopTimer = setInterval(() => {
      if (soundEnabled && currentSoundType === "bell" && !timerPaused) playSingleBell();
    }, 16000);
    activeAudioCleanup = () => clearInterval(bellLoopTimer);
    return;
  }

  if (type === "water_drops") {
    playWaterDropSound();
    const dropInt = setInterval(() => {
      if (soundEnabled && currentSoundType === "water_drops" && !timerPaused) playWaterDropSound();
    }, 2400);
    activeAudioCleanup = () => clearInterval(dropInt);
    return;
  }

  if (type === "crickets") {
    const crInt = setInterval(() => {
      if (!soundEnabled || currentSoundType !== "crickets" || timerPaused || !audioCtx) return;
      const now = audioCtx.currentTime;
      [0, 0.14].forEach(offset => {
        const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(4150, now + offset);
        const v = Math.max(0.0005, 0.035 * soundVolume);
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.exponentialRampToValueAtTime(v, now + offset + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.09);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + offset); osc.stop(now + offset + 0.1);
      });
    }, 2200);
    activeAudioCleanup = () => clearInterval(crInt);
    return;
  }

  try {
    const bufferSize = audioCtx.sampleRate * 4;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.65;
    }
    const src = audioCtx.createBufferSource(); src.buffer = noiseBuffer; src.loop = true;
    const lowpass = audioCtx.createBiquadFilter(); lowpass.type = "lowpass";
    const lfo = audioCtx.createOscillator(), lfoGain = audioCtx.createGain(), master = audioCtx.createGain();
    master.gain.setValueAtTime(Math.max(0.001, 0.16 * soundVolume), audioCtx.currentTime);

    if (type === "rain") { lowpass.frequency.value = 620; lfo.frequency.value = 0.18; lfoGain.gain.value = 90; }
    else if (type === "wind") { lowpass.frequency.value = 340; lfo.frequency.value = 0.09; lfoGain.gain.value = 130; }
    else { lowpass.frequency.value = 280; lfo.frequency.value = 0.11; lfoGain.gain.value = 170; }

    lfo.connect(lfoGain); lfoGain.connect(lowpass.frequency);
    src.connect(lowpass); lowpass.connect(master); master.connect(audioCtx.destination);
    src.start(); lfo.start();
    activeAudioCleanup = () => { try { src.stop(); lfo.stop(); } catch (e) {} };
  } catch (e) {}
}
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
      playSingleBell();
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
    playWaterDropSound(type === "rice" ? 1.1 : 0.75);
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

    let startX = 0, startY = 0, moved = false;
    item.onpointerdown = (e) => { e.preventDefault(); item.setPointerCapture(e.pointerId); startX = e.clientX; startY = e.clientY; moved = false; item.style.zIndex = "50"; };
    item.onpointermove = (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 8) moved = true;
      item.style.transform = `translate(${dx}px, ${dy}px) scale(1.15)`;
    };
    item.onpointerup = (e) => {
      if (!item.hasPointerCapture(e.pointerId)) return;
      item.releasePointerCapture(e.pointerId); item.style.transform = "";
      if (!moved) { placeGrain(item, g.type); return; }
      const targetBox = document.getElementById(g.type === "rice" ? "drop-rice" : "drop-bean").getBoundingClientRect();
      if (e.clientX >= targetBox.left - 30 && e.clientX <= targetBox.right + 30 && e.clientY >= targetBox.top - 30 && e.clientY <= targetBox.bottom + 30) {
        placeGrain(item, g.type);
      }
    };
    bowl.appendChild(item);
  });
}

/* 2. PIRKSTA CEĻŠ */
function initFingerPath(stage) {
  stage.innerHTML = `
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
      <canvas id="path-canvas" width="760" height="260" style="max-width:92vw;border-radius:24px;background:rgba(255,255,255,0.85);border:2px solid #cbd5e1;touch-action:none;cursor:pointer;"></canvas>
      <div id="path-status" style="font-size:1.1rem;font-weight:700;color:#4f7d63;">Pieskaries zilajam aplim kreisajā pusē un lēnām ved pirkstu pa līniju!</div>
    </div>
  `;
  const c = document.getElementById("path-canvas"), ctx = c.getContext("2d"), pts = [];
  for (let x = 70; x <= 690; x += 10) {
    const t = (x - 70) / 620;
    pts.push({ x, y: 130 + Math.sin(t * Math.PI * 2) * 65 });
  }
  let maxIdx = 0, drawing = false;

  function renderPath() {
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 22; ctx.lineCap = "round";
    ctx.beginPath(); pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)); ctx.stroke();
    if (maxIdx > 0) {
      ctx.strokeStyle = "#4f7d63"; ctx.lineWidth = 22;
      ctx.beginPath(); for (let i = 0; i <= maxIdx; i++) i === 0 ? ctx.moveTo(pts[i].x, pts[i].y) : ctx.lineTo(pts[i].x, pts[i].y); ctx.stroke();
    }
    const end = pts[pts.length - 1];
    ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.arc(end.x, end.y, 18, 0, Math.PI * 2); ctx.fill();
    const cur = pts[maxIdx];
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(cur.x, cur.y, 20, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cur.x, cur.y, 7, 0, Math.PI * 2); ctx.fill();
  }

  function handleMove(e) {
    if (!drawing) return;
    const rect = c.getBoundingClientRect();
    const px = (e.clientX - rect.left) * (c.width / rect.width), py = (e.clientY - rect.top) * (c.height / rect.height);
    for (let i = maxIdx; i < Math.min(pts.length, maxIdx + 8); i++) {
      if (Math.hypot(px - pts[i].x, py - pts[i].y) < 42) {
        maxIdx = i;
        if (maxIdx === pts.length - 1) {
          drawing = false; playWaterDropSound(1.2);
          document.getElementById("path-status").textContent = "🌿 Lieliski! Ceļš noiets līdz galam.";
          setTimeout(() => { maxIdx = 0; renderPath(); }, 2200);
        }
        renderPath(); break;
      }
    }
  }
  c.onpointerdown = (e) => { drawing = true; c.setPointerCapture(e.pointerId); handleMove(e); };
  c.onpointermove = handleMove;
  c.onpointerup = () => { drawing = false; };
  renderPath();
}
/* 3. KRĪTOŠĀS LĀSES PEĻĶĒ ("Ūdens apļi") */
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

/* 4. FONA DABAS ANIMĀCIJAS */
function startBgCanvas(mode) {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const items = Array.from({ length: mode === "bubbles_up" ? 22 : 55 }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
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


/* 5. AKTIVITĀTES ATVĒRŠANA UN AIZVĒRŠANA */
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
  } else if (act.kind === "ripples") {
    stage.innerHTML = `<canvas id="ripples-canvas" width="760" height="360" style="max-width:94vw;border-radius:28px;background:linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%);box-shadow:inset 0 -20px 50px rgba(2,132,199,0.12);"></canvas>`;
    initFallingDropsCanvas();
  } else if (act.kind === "touch_ripples") {
    stage.innerHTML = `<div id="tap-pond" style="width:min(95vw,920px);height:min(62vh,460px);border-radius:28px;background:linear-gradient(180deg, #e0f2fe 0%, #bae6fd 100%);border:2.5px solid #7dd3fc;position:relative;overflow:hidden;cursor:pointer;box-shadow:inset 0 0 40px rgba(2,132,199,0.1);"></div>`;
    const pond = document.getElementById("tap-pond");
    pond.onpointerdown = (e) => {
      const rect = pond.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      playWaterDropSound();
      [0, 180, 360].forEach((delay, idx) => {
        setTimeout(() => {
          const ring = document.createElement("div");
          ring.style.cssText = `position:absolute;left:${x - 16}px;top:${y - 16}px;width:32px;height:32px;border-radius:50%;border:${3 - idx * 0.5}px solid rgba(2,132,199,${0.8 - idx * 0.2});pointer-events:none;transition:all 2.1s ease-out;opacity:0.9;`;
          pond.appendChild(ring);
          requestAnimationFrame(() => { ring.style.transform = "scale(7.5)"; ring.style.opacity = "0"; });
          setTimeout(() => ring.remove(), 2200);
        }, delay);
      });
    };
  } else if (act.kind === "squeeze_ball") {
    stage.innerHTML = `<div id="sq-ball" style="width:210px;height:210px;border-radius:50%;background:radial-gradient(circle at 35% 30%, #fed7aa, #ea580c);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:1.3rem;cursor:pointer;transition:transform 0.35s ease;box-shadow:0 16px 40px rgba(234,88,12,0.35);touch-action:none;">Pieskaries un turi</div>`;
    const b = document.getElementById("sq-ball");
    b.onpointerdown = () => { b.style.transform = "scale(0.76)"; b.textContent = "Saspiežam..."; playWaterDropSound(0.75); };
    b.onpointerup = b.onpointerleave = () => { b.style.transform = "scale(1)"; b.textContent = "Pieskaries un turi"; };
    } else if (act.kind === "ball_home") {
    stage.innerHTML = `<canvas id="home-canvas" width="800" height="340" style="max-width:94vw;border-radius:28px;background:rgba(255,255,255,0.85);border:2px solid #cbd5e1;"></canvas>`;
    initBallHomeCanvas();
  } else if (act.kind === "pop_circles") {
    stage.innerHTML = `<div id="pop-area" style="width:min(95vw,920px);height:min(62vh,460px);border-radius:28px;background:rgba(255,255,255,0.7);border:2px solid #ddd6fe;position:relative;overflow:hidden;"></div>`;
    initPopCircles();
  } else if (act.kind === "attention_beam") {
    stage.innerHTML = `<canvas id="beam-canvas" width="800" height="380" style="max-width:95vw;border-radius:28px;background:#0f172a;border:2px solid #334155;"></canvas>`;
    initAttentionBeam();
  } else if (act.kind === "touch_flash") {
    stage.innerHTML = `<div id="flash-pad" style="width:min(95vw,940px);height:min(64vh,480px);border-radius:28px;background:#1e293b;border:3px solid #475569;position:relative;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.5);font-size:1.3rem;font-weight:700;">Pieskaries jebkurā vietā</div>`;
    initTouchFlash();
  } else if (act.kind === "touch_symbol") {
    stage.innerHTML = `<div id="sym-pad" style="width:min(95vw,940px);height:min(64vh,480px);border-radius:28px;background:#fffbeb;border:3px solid #fde68a;position:relative;overflow:hidden;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#92400e;font-size:1.3rem;font-weight:700;">Pieskaries jebkurā vietā</div>`;
    initTouchSymbol();
  } else if (act.kind === "touch_sparks") {
    stage.innerHTML = `<div id="spark-pad" style="width:min(95vw,940px);height:min(64vh,480px);border-radius:28px;background:#0f172a;border:3px solid #334155;position:relative;overflow:hidden;cursor:pointer;touch-action:none;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.5);font-size:1.3rem;font-weight:700;">Pieskaries vai pārvelc roku</div>`;
    initTouchSparks();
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
  resetTimer(); stopAllMotion(); stopAmbientSound();
  document.getElementById("end-transition").classList.remove("open");
  document.getElementById("activity-view").classList.remove("open");
}

function startMainSceneLoop() {
  let t = 0;
  function frame() {
    if (!reducedMotion && !timerPaused) t += 0.016;
    const obj = document.getElementById("anim-obj"), kind = currentActivity.kind;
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
    } else if (kind === "blobs" || kind === "color_fade") {
      document.getElementById("activity-view").style.background = `hsl(${Math.round((t * 10) % 360)}, 38%, 90%)`;
    } else if (kind === "stars") {
      const stars = document.querySelectorAll("#stars-wrap .star-item");
      stars.forEach((st, i) => {
        let d = Math.abs(((t / 15) % 1) - (i + 0.5) / stars.length);
        if (d > 0.5) d = 1 - d;
        const g = Math.max(0, 1 - d * stars.length * 1.45), sm = g * g * (3 - 2 * g);
        st.style.opacity = String(0.14 + sm * 0.86); st.style.transform = `scale(${0.85 + sm * 0.3})`;
      });
    } else if (kind === "hourglass") {
      const hc = document.getElementById("hg-canvas");
      if (hc) {
        const ctx = hc.getContext("2d"), ratio = timerTotal > 0 ? (timerRemainingMs / (timerTotal * 1000)) : (1 - ((t / 60) % 1));
        ctx.clearRect(0, 0, 260, 280); ctx.strokeStyle = "#78716c"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(55, 25); ctx.lineTo(205, 25); ctx.lineTo(130, 140); ctx.lineTo(205, 255); ctx.lineTo(55, 255); ctx.lineTo(130, 140); ctx.closePath(); ctx.stroke();
        ctx.fillStyle = "#eab308";
        if (ratio > 0.02) { const hTop = 100 * ratio, wTop = 68 * ratio; ctx.beginPath(); ctx.moveTo(130 - wTop, 136 - hTop); ctx.lineTo(130 + wTop, 136 - hTop); ctx.lineTo(130, 136); ctx.closePath(); ctx.fill(); ctx.fillRect(128.5, 140, 3, 110); }
        const done = 1 - ratio;
        if (done > 0.02) { const hBot = 100 * done, wBot = 68 * done; ctx.beginPath(); ctx.moveTo(62, 251); ctx.lineTo(198, 251); ctx.lineTo(130 + wBot * 0.4, 251 - hBot); ctx.lineTo(130 - wBot * 0.4, 251 - hBot); ctx.closePath(); ctx.fill(); }
      }
    }
    sceneRafId = requestAnimationFrame(frame);
  }
  sceneRafId = requestAnimationFrame(frame);
}

function renderCategories() {
  document.getElementById("categories").innerHTML = CATEGORIES.map(c => `<button class="cat-btn ${c.id === activeCategory ? "active" : ""}" type="button" onclick="selectCategory('${c.id}')"><span>${c.icon}</span><span>${c.label}</span></button>`).join("");
}
function selectCategory(id) { activeCategory = id; renderCategories(); renderActivities(); }
function renderActivities() {
  const list = ACTIVITIES.filter(a => a.cat === activeCategory);
  document.getElementById("activities-grid").innerHTML = list.map((a, idx) => `<button class="card" type="button" onclick="openActivityById('${a.id}')"><div class="card-top"><div class="pecs-box">${a.icon}</div><span class="card-num">${String(idx + 1).padStart(2, "0")}</span></div><div class="card-title">${a.title}</div><div class="card-desc">${a.desc}</div></button>`).join("");
}
renderCategories(); renderActivities();
/* 6 JAUNĀS UZMANĪBAS UN PIESKĀRIENU AKTIVITĀTES */
function initBallHomeCanvas() {
  const c = document.getElementById("home-canvas"); if (!c) return;
  const ctx = c.getContext("2d");

  const routes = [
    { // 1. No kreisās uz labo -> Mājiņa
      goal: "🏠", color: "#f97316",
      point: (t) => ({ x: 90 + t * 590, y: 175 + Math.sin(t * Math.PI * 2) * 75 })
    },
    { // 2. No labās uz kreiso -> Zieds
      goal: "🌸", color: "#ec4899",
      point: (t) => ({ x: 700 - t * 590, y: 175 - Math.sin(t * Math.PI * 2.5) * 70 })
    },
    { // 3. No augšas uz leju -> Ezītis
      goal: "🦔", color: "#10b981",
      point: (t) => ({ x: 400 + Math.sin(t * Math.PI * 3) * 165, y: 55 + t * 220 })
    },
    { // 4. Pa diagonāli no apakšas uz augšu -> Zvaigzne
      goal: "⭐", color: "#3b82f6",
      point: (t) => ({ x: 110 + t * 570, y: 270 - t * 195 + Math.sin(t * Math.PI * 2) * 38 })
    }
  ];

  let routeIdx = 0, prog = 0, pauseTimer = 0;

  function draw() {
    if (!document.getElementById("home-canvas")) return;
    const r = routes[routeIdx];
    ctx.clearRect(0, 0, c.width, c.height);

    // Punktiņu taka
    ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 10; ctx.setLineDash([14, 14]);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const p = r.point(i / 60);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.stroke(); ctx.setLineDash([]);

    // Galamērķis
    const endPt = r.point(1);
    ctx.font = "54px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(r.goal, endPt.x, endPt.y);

    if (!reducedMotion && !timerPaused) {
      if (pauseTimer > 0) {
        pauseTimer--;
        if (pauseTimer === 0) { prog = 0; routeIdx = (routeIdx + 1) % routes.length; }
      } else {
        prog += 0.003;
        if (prog >= 1) { prog = 1; pauseTimer = 85; playWaterDropSound(1.25); }
      }
    }

    const cur = r.point(prog);
    ctx.fillStyle = pauseTimer > 0 ? "#22c55e" : r.color;
    ctx.beginPath(); ctx.arc(cur.x, cur.y, pauseTimer > 0 ? 28 : 22, 0, Math.PI * 2); ctx.fill();
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
function initPopCircles() {
  const area = document.getElementById("pop-area"); if (!area) return;
  const colors = ["#ef4444", "#3b82f6", "#eab308", "#22c55e", "#a855f7", "#ec4899"];
  const spawn = () => {
    if (!document.getElementById("pop-area")) return;
    if (!reducedMotion && !timerPaused) {
      const el = document.createElement("div");
      const size = 65 + Math.random() * 55;
      const col = colors[Math.floor(Math.random() * colors.length)];
      el.style.cssText = `position:absolute;left:${10 + Math.random() * 78}%;top:${10 + Math.random() * 72}%;width:${size}px;height:${size}px;border-radius:50%;background:${col};opacity:0.85;transform:scale(0.3);transition:transform 2.6s ease-out, opacity 0.35s ease;box-shadow:0 8px 24px rgba(0,0,0,0.15);`;
      area.appendChild(el);
      requestAnimationFrame(() => { el.style.transform = "scale(1.35)"; });
      setTimeout(() => {
        if (!el.parentNode) return;
        el.style.transform = "scale(1.85)"; el.style.opacity = "0";
        playWaterDropSound(1.3);
        setTimeout(() => el.remove(), 380);
      }, 2700);
    }
    setTimeout(spawn, 1600);
  };
  spawn();
}

function initAttentionBeam() {
  const c = document.getElementById("beam-canvas"); if (!c) return;
  const ctx = c.getContext("2d");
  let t = 0;
  function draw() {
    if (!document.getElementById("beam-canvas")) return;
    ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
    ctx.fillRect(0, 0, c.width, c.height);
    if (!reducedMotion && !timerPaused) t += 0.018;
    const x = c.width / 2 + Math.sin(t) * (c.width * 0.34);
    const y = c.height / 2 + Math.sin(t * 1.4) * (c.height * 0.28);
    const r = 34 + Math.sin(t * 4) * 8;
    const grad = ctx.createRadialGradient(x, y, 4, x, y, r * 2.4);
    grad.addColorStop(0, "#fef08a"); grad.addColorStop(0.5, "rgba(250, 204, 21, 0.45)"); grad.addColorStop(1, "rgba(250, 204, 21, 0)");
    ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(x, y, r * 0.65, 0, Math.PI * 2); ctx.fill();
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

function initTouchFlash() {
  const pad = document.getElementById("flash-pad"); if (!pad) return;
  const cols = ["#ef4444", "#3b82f6", "#22c55e", "#eab308", "#a855f7", "#f97316"];
  let idx = 0;
  pad.onpointerdown = (e) => {
    const col = cols[idx++ % cols.length];
    pad.style.background = col;
    pad.textContent = "";
    playWaterDropSound(0.8 + (idx % 5) * 0.12);
    setTimeout(() => { if (pad) pad.style.background = "#1e293b"; }, 950);
  };
}

function initTouchSymbol() {
  const pad = document.getElementById("sym-pad"); if (!pad) return;
  const syms = ["☀️", "🦋", "⭐", "❤️", "🦉", "🌸", "🎵", "🌈"];
  const notes = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 493.9, 523.3];
  let idx = 0;
  pad.onpointerdown = (e) => {
    const rect = pad.getBoundingClientRect();
    const sym = syms[idx % syms.length];
    const freq = notes[idx % notes.length];
    idx++;
    playWaterDropSound(freq / 380);
    const el = document.createElement("div");
    el.textContent = sym;
    el.style.cssText = `position:absolute;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;transform:translate(-50%,-50%) scale(0.3);font-size:6.5rem;pointer-events:none;transition:all 0.5s cubic-bezier(0.34,1.56,0.64,1);`;
    pad.innerHTML = "";
    pad.appendChild(el);
    requestAnimationFrame(() => { el.style.transform = "translate(-50%,-50%) scale(1.15)"; });
  };
}

function initTouchSparks() {
  const pad = document.getElementById("spark-pad"); if (!pad) return;
  const cols = ["#fde047", "#38bdf8", "#f472b6", "#4ade80", "#fb923c"];
  let lastSound = 0;
  const spawnSpark = (e) => {
    const rect = pad.getBoundingClientRect();
    const now = performance.now();
    if (now - lastSound > 180) { lastSound = now; playWaterDropSound(0.9 + Math.random() * 0.6); }
    const sp = document.createElement("div");
    sp.textContent = "✨";
    sp.style.cssText = `position:absolute;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;transform:translate(-50%,-50%) scale(0.6);font-size:3.2rem;color:${cols[Math.floor(Math.random()*cols.length)]};pointer-events:none;transition:all 1.1s ease-out;opacity:1;`;
    pad.appendChild(sp);
    requestAnimationFrame(() => { sp.style.transform = `translate(${-50 + (Math.random()*60-30)}%, -140%) scale(1.5)`; sp.style.opacity = "0"; });
    setTimeout(() => sp.remove(), 1150);
  };
  pad.onpointerdown = (e) => { pad.textContent = ""; spawnSpark(e); };
  pad.onpointermove = (e) => { if (e.buttons > 0 || e.pointerType === "touch") spawnSpark(e); };
}

