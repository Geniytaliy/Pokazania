// ============================================================
//  ПОКАЗАНИЯ — Этюд (Исправлено: удален битый код, добавлен эмбиент)
// ============================================================

// ===== ЭЛЕМЕНТЫ DOM =====
const internalEl = document.getElementById("internal");
const spokenEl = document.getElementById("spoken");
const innerEl = document.getElementById("inner-response");
const choicesEl = document.getElementById("choices");
const silhouette = document.getElementById("silhouette");
const head = document.getElementById("head");
const memoryEl = document.getElementById("memory");
const gestureHint = document.getElementById("gesture-hint");
// ===== МЕНЮ =====
const mainMenu = document.getElementById('main-menu');
const endMenu = document.getElementById('end-menu');
const btnStart = document.getElementById('btn-start');
const btnLoad = document.getElementById('btn-load');
const btnRestart = document.getElementById('btn-restart');
const btnSave = document.getElementById('btn-save');
const endTitle = document.getElementById('end-title');
const endText = document.getElementById('end-text');
const endIcon = document.getElementById('end-icon');

// ===== СОСТОЯНИЕ =====
const state = {
  truth: 0,
  lie: 0,
  silence: 0,
  
  player: {
    witness: 0,
    accomplice: 0,
    criminal: 0,
    falseLead: 0
  },
  
  interrogator: {
    investigator: 0,
    avenger: 0,
    puppeteer: 0,
    entity: 0
  }
};
// ===== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ =====
let currentIndex = 0;
let phase = "question";
let selectedOption = null;
let selectedButton = null;
let activeDrag = null;
let flowToken = 0;
let memoryHideTimer = null;
let isEndingShown = false;
let audioCtx = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function show(el) {
  el.classList.remove("hidden");
  requestAnimationFrame(() => el.classList.add("visible"));
}

function hideAllTexts() {
  [internalEl, spokenEl, innerEl].forEach(el => {
    el.classList.remove("visible");
    el.classList.add("hidden");
    el.textContent = "";
  });
}

function hideMemory() {
  if (memoryHideTimer) clearTimeout(memoryHideTimer);
  memoryHideTimer = null;
  memoryEl.classList.remove("visible");
  memoryHideTimer = setTimeout(() => {
    memoryEl.classList.add("hidden");
    memoryEl.style.backgroundImage = "";
    memoryHideTimer = null;
  }, 600);
}

function showMemory(src) {
  if (!src) return;
  if (memoryHideTimer) clearTimeout(memoryHideTimer);
  memoryHideTimer = null;
  memoryEl.style.backgroundImage = `url("${src}")`;
  memoryEl.classList.remove("hidden");
  requestAnimationFrame(() => memoryEl.classList.add("visible"));
}

function updateSilhouette() {
  silhouette.classList.remove("reveal-1", "reveal-2", "reveal-3", "interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity");
  head.classList.remove("interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity");
  
  const pressure = state.lie + state.silence * 0.8 + state.truth * 0.45 + currentIndex * 0.4;
  
  const role = getDominantRole(state.interrogator);
  silhouette.classList.add(`interrogator-${role}`);
  head.classList.add(`interrogator-${role}`);
  
  const colors = {
    investigator: 'rgba(100, 150, 255, 0.15)',
    avenger: 'rgba(255, 80, 80, 0.25)',
    puppeteer: 'rgba(180, 80, 255, 0.20)',
    entity: 'rgba(0, 200, 255, 0.10)'
  };
  
  const shadowColor = colors[role] || 'rgba(255,255,255,0.05)';
  silhouette.style.boxShadow = `0 0 60px ${shadowColor}, 0 0 120px ${shadowColor}`;
  
  if (pressure > 2.2) silhouette.classList.add("reveal-1");
  if (pressure > 4.8) silhouette.classList.add("reveal-2");
  if (pressure > 7.2) silhouette.classList.add("reveal-3");
  
  const intensity = Math.min(1, pressure / 10);
  head.style.opacity = 0.3 + (intensity * 0.7);
  head.style.boxShadow = `0 0 40px ${shadowColor}, 0 0 80px ${shadowColor}`;
}

function getDominantRole(roleObject) {
  let maxRole = null;
  let maxPoints = -1;
  for (const [role, points] of Object.entries(roleObject)) {
    if (points > maxPoints) {
      maxPoints = points;
      maxRole = role;
    }
  }
  return maxRole || "witness";
}

function getEnding() {
  const playerRole = getDominantRole(state.player);
  const interrogatorRole = getDominantRole(state.interrogator);
  const finalInterrogator = interrogatorRole || "investigator";
  
  return endings[playerRole]?.[finalInterrogator] || "Разговор окончен. История — ещё нет.";
}

function renderChoices(options) {
  choicesEl.innerHTML = "";
  options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = opt.label;
    btn.type = "button";
    btn.dataset.choiceIndex = String(index);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      selectChoice(opt, btn);
    });
    btn.addEventListener("pointerdown", (e) => beginChoiceDrag(e, btn));
    btn.addEventListener("pointermove", moveChoiceDrag);
    btn.addEventListener("pointerup", endChoiceDrag);
    btn.addEventListener("pointercancel", cancelChoiceDrag);
    choicesEl.appendChild(btn);
  });
}

function startQuestion() {
  // Скрываем меню при старте игры
if (mainMenu) mainMenu.classList.add('hidden');
  if (currentIndex >= questions.length) {
    showEnding();
    return;
  }

  flowToken += 1;
  phase = "question";
  selectedOption = null;
  selectedButton = null;
  activeDrag = null;
  hideAllTexts();
  hideMemory();
  gestureHint.classList.add("hidden");
  choicesEl.classList.add("hidden");
  updateSilhouette();

  const q = questions[currentIndex];
  const internalText = typeof q.internal === "function" ? q.internal() : q.internal;
  internalEl.textContent = internalText;
  show(internalEl);

  setTimeout(() => {
    renderChoices(q.options);
    choicesEl.classList.remove("hidden");
  }, 500);
}

function selectChoice(option, button) {
  if (phase !== "question" && phase !== "selected") return;

  if (selectedButton) selectedButton.classList.remove("selected");
  selectedOption = option;
  selectedButton = button;
  selectedButton.classList.add("selected");
  innerEl.textContent = option.inner || "";
  show(innerEl);
  gestureHint.classList.remove("hidden");
  phase = "selected";
}

function beginChoiceDrag(event, button) {
  if (phase !== "selected" || button !== selectedButton || event.button > 0) return;
  event.preventDefault();
  activeDrag = {
    pointerId: event.pointerId,
    button,
    startX: event.clientX,
    startY: event.clientY,
    moved: false
  };
  button.setPointerCapture(event.pointerId);
  button.classList.add("dragging");
}

function moveChoiceDrag(event) {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const dx = event.clientX - activeDrag.startX;
  const dy = event.clientY - activeDrag.startY;
  if (Math.abs(dx) + Math.abs(dy) > 10) activeDrag.moved = true;
  if (activeDrag.moved) {
    activeDrag.button.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  }
}

function isOverInterrogator(x, y) {
  const target = head.getBoundingClientRect();
  const horizontalPadding = Math.max(50, target.width * 0.8);
  const verticalPadding = Math.max(42, target.height * 0.45);
  return x >= target.left - horizontalPadding && x <= target.right + horizontalPadding &&
    y >= target.top - verticalPadding && y <= target.bottom + verticalPadding;
}

function endChoiceDrag(event) {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const drag = activeDrag;
  activeDrag = null;
  drag.button.classList.remove("dragging");
  drag.button.style.transform = "";
  if (drag.button.hasPointerCapture(event.pointerId)) drag.button.releasePointerCapture(event.pointerId);

  if (drag.moved && isOverInterrogator(event.clientX, event.clientY)) {
    confirmChoice();
  }
}

function cancelChoiceDrag(event) {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  activeDrag.button.classList.remove("dragging");
  activeDrag.button.style.transform = "";
  activeDrag = null;
}

function applyEffects(option) {
  const effects = option.effects || {};
  
  if (effects.truth) state.truth += effects.truth;
  if (effects.lie) state.lie += effects.lie;
  if (effects.silence) state.silence += effects.silence;
  
  if (effects.player) {
    for (const [role, points] of Object.entries(effects.player)) {
      if (state.player[role] !== undefined) {
        state.player[role] += points;
      }
    }
  }
  
  if (effects.interrogator) {
    for (const [role, points] of Object.entries(effects.interrogator)) {
      if (state.interrogator[role] !== undefined) {
        state.interrogator[role] += points;
      }
    }
  }

  updateSilhouette();
}

function resolveVisualEvent(option, question) {
  if (option.visualEvent) return option.visualEvent;
  if (question.visualEvent) return question.visualEvent;
  // Compatibility for existing scenario data while choices are migrated to
  // their own answer-specific visual events.
  return question.memory ? { type: "memory", src: question.memory } : null;
}

function showVisualEvent(event) {
  if (!event) return 0;
  if (typeof event === "string") {
    showMemory(event);
    return 1600;
  }
  if (event.type === "memory" && event.src) {
    showMemory(event.src);
    return Number(event.duration) || 1600;
  }
  if (event.type === "pressure") {
    silhouette.classList.add("reveal-1");
    return Number(event.duration) || 1200;
  }
  return Number(event.duration) || 0;
}

function waitFor(ms, token) {
  return new Promise(resolve => setTimeout(() => resolve(token === flowToken), ms));
}

async function confirmChoice() {
  if (phase !== "selected" || !selectedOption) return;

  const option = selectedOption;
  const question = questions[currentIndex];
  const token = flowToken;
  phase = "presenting";
  gestureHint.classList.add("hidden");
  innerEl.classList.remove("visible");
  innerEl.classList.add("hidden");
  choicesEl.classList.add("hidden");
  hideMemory();
  applyEffects(option);

  spokenEl.textContent = option.spoken || "";
  show(spokenEl);
  const spokenDuration = Math.min(4800, Math.max(1800, (option.spoken || "").length * 34));
  if (!await waitFor(spokenDuration, token)) return;

  const visualDuration = showVisualEvent(resolveVisualEvent(option, question));
  if (visualDuration && !await waitFor(visualDuration, token)) return;

  currentIndex += 1;
  startQuestion();
}

function showEnding() {
  if (isEndingShown) return;
  isEndingShown = true;
  
  phase = "done";
  flowToken += 1;
  hideAllTexts();
  hideMemory();
  gestureHint.classList.add("hidden");
  choicesEl.classList.add("hidden");
  
  const endingText = getEnding();
  internalEl.textContent = endingText;
  show(internalEl);
  updateSilhouette();
  // Показываем меню конца истории
if (endMenu) {
  endMenu.classList.remove('hidden');
  const playerRole = getDominantRole(state.player);
  endIcon.className = 'end-icon ' + playerRole;
  endTitle.textContent = 'ИСТОРИЯ ЗАВЕРШЕНА';
  endText.textContent = endingText;
}
}

// ===== ЗАЦИКЛЕННЫЙ ЭМБИЕНТ =====
function startAmbientSound() {
    const ctx = ensureAudio();
    if (!ctx) return;

    // 1. Низкий гул
    const oscLow = ctx.createOscillator();
    const gainLow = ctx.createGain();
    oscLow.type = "sine";
    oscLow.frequency.setValueAtTime(55, ctx.currentTime);
    gainLow.gain.setValueAtTime(0.04, ctx.currentTime);
    gainLow.gain.exponentialRampToValueAtTime(0.02, ctx.currentTime + 4);
    oscLow.connect(gainLow);
    gainLow.connect(ctx.destination);
    oscLow.start(ctx.currentTime);
    
    setInterval(() => {
        if(ctx.state === 'running') {
            const now = ctx.currentTime;
            gainLow.gain.setValueAtTime(0.04, now);
            gainLow.gain.exponentialRampToValueAtTime(0.02, now + 4);
        }
    }, 6000);

    // 2. Высокий звон (напряжение)
    const oscHigh = ctx.createOscillator();
    const gainHigh = ctx.createGain();
    oscHigh.type = "sawtooth";
    oscHigh.frequency.setValueAtTime(220, ctx.currentTime);
    gainHigh.gain.setValueAtTime(0.002, ctx.currentTime);
    gainHigh.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 5);
    oscHigh.connect(gainHigh);
    gainHigh.connect(ctx.destination);
    oscHigh.start(ctx.currentTime);
    
    setInterval(() => {
        if(ctx.state === 'running') {
            const now = ctx.currentTime;
            gainHigh.gain.setValueAtTime(0.002, now);
            gainHigh.gain.exponentialRampToValueAtTime(0.0005, now + 5);
        }
    }, 7000);

    // 3. Шум (старая плёнка)
    const bufferSize = ctx.sampleRate * 10;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.015; 
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;
    const gainNoise = ctx.createGain();
    gainNoise.gain.setValueAtTime(0.035, ctx.currentTime);
    noise.connect(gainNoise);
    gainNoise.connect(ctx.destination);
    noise.start(ctx.currentTime);
}

let ambientStarted = false;
document.body.addEventListener("click", () => {
    if (!ambientStarted) {
        const ctx = ensureAudio();
        if (ctx && ctx.state === "running") {
            startAmbientSound();
            ambientStarted = true;
        }
    }
}, { once: true });

// Вопрос запускается только после нажатия «Начать» или успешной загрузки.
// ===== СОХРАНЕНИЕ =====
function saveGame() {
  const saveData = {
    state: state,
    currentIndex: currentIndex,
    phase: phase,
    isEndingShown: isEndingShown
  };
  try {
    localStorage.setItem('pokazaniya_save', JSON.stringify(saveData));
    showNotification('Сохранено');
  } catch (e) {
    showNotification('Ошибка сохранения');
  }
}

function loadGame() {
  try {
    const raw = localStorage.getItem('pokazaniya_save');
    if (!raw) {
      showNotification('Сохранений нет');
      return false;
    }
    const data = JSON.parse(raw);
    
    // Восстанавливаем накопленные показатели, включая вложенные объекты.
    Object.assign(state, data.state);
    state.player = { ...state.player, ...(data.state?.player || {}) };
    state.interrogator = { ...state.interrogator, ...(data.state?.interrogator || {}) };
    currentIndex = Math.max(0, Math.min(Number(data.currentIndex) || 0, questions.length));

    // Сохранение доступно на экране финала: повторно отрисовываем его.
    isEndingShown = false;
    if (mainMenu) mainMenu.classList.add('hidden');
    if (endMenu) endMenu.classList.add('hidden');
    hideAllTexts();
    hideMemory();
    gestureHint.classList.add("hidden");
    choicesEl.classList.add("hidden");
    startQuestion();

    showNotification('Загружено');
    return true;
  } catch (e) {
    showNotification('Ошибка загрузки');
    return false;
  }
}

function showNotification(text) {
  const el = document.createElement('div');
  el.className = 'notification';
  el.textContent = text;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}
// Старт
if (btnStart) {
  btnStart.addEventListener('click', () => {
    if (mainMenu) mainMenu.classList.add('hidden');
    startQuestion();
  });
}

// Загрузка
if (btnLoad) {
  btnLoad.addEventListener('click', () => {
    const loaded = loadGame();
    if (loaded && mainMenu) mainMenu.classList.add('hidden');
  });
}

// Перезапуск
if (btnRestart) {
  btnRestart.addEventListener('click', () => {
    location.reload();
  });
}

// Сохранение
if (btnSave) {
  btnSave.addEventListener('click', saveGame);
}
