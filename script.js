// ============================================================
//  ПОКАЗАНИЯ — Этюд (Исправлено: удален битый код, добавлен эмбиент)
// ============================================================

// ===== ЭЛЕМЕНТЫ DOM =====
const internalEl = document.getElementById("internal");
const spokenEl = document.getElementById("spoken");
const innerEl = document.getElementById("inner-response");
const innerTextEl = document.getElementById("inner-response-text");
const quickSave = document.getElementById("btn-quick-save");
const choicesEl = document.getElementById("choices");
const silhouette = document.getElementById("silhouette");
const head = document.getElementById("head");
const memoryEl = document.getElementById("memory");
const gestureHint = document.getElementById("gesture-hint");
const journalToggle = document.getElementById("btn-journal");
const journalPanel = document.getElementById("journal-panel");
const journalBackdrop = document.getElementById("journal-backdrop");
const journalEntriesEl = document.getElementById("journal-entries");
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
  testimony: {},
  usedBonuses: [],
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
let journalOpen = false;
let journalEntries = [];
let isEndingShown = false;
let audioCtx = null;
let sessionElapsedMs = 0;
let sessionSegmentStartedAt = null;
let sessionClockTimer = null;
let visibilityResumeEpoch = 0;
let currentBaseInternalText = "";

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
    if (el === innerEl) innerTextEl.textContent = "";
    else el.textContent = "";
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

function renderJournal() {
  journalEntriesEl.replaceChildren();
  journalEntries.forEach(entry => {
    const row = document.createElement("div");
    row.className = `journal-entry ${entry.kind || ""}`;
    const time = document.createElement("span");
    time.className = "journal-entry-time";
    time.textContent = entry.time;
    row.append(time, document.createTextNode(entry.text));
    journalEntriesEl.appendChild(row);
  });
  if (journalOpen) journalEntriesEl.scrollTop = journalEntriesEl.scrollHeight;
}

function persistJournal() {
  try {
    localStorage.setItem("pokazaniya_journal", JSON.stringify(journalEntries));
  } catch (error) {
    // The in-memory journal remains available if browser storage is full.
  }
}

function addJournalEntry(kind, text) {
  journalEntries.push({
    kind,
    text: String(text || ""),
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
  });
  persistJournal();
  renderJournal();
}

function elapsedSessionMs() {
  return sessionElapsedMs + (sessionSegmentStartedAt === null ? 0 : performance.now() - sessionSegmentStartedAt);
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  return `${String(minutes).padStart(2, "0")} мин ${String(totalSeconds % 60).padStart(2, "0")} сек`;
}

function renderSessionDuration() {
  const durationEl = document.getElementById("journal-duration");
  if (durationEl) durationEl.textContent = `Время прохождения: ${formatDuration(elapsedSessionMs())}`;
}

function startSessionClock(restoredMs = 0) {
  sessionElapsedMs = Math.max(0, Number(restoredMs) || 0);
  sessionSegmentStartedAt = performance.now();
  if (sessionClockTimer) clearInterval(sessionClockTimer);
  sessionClockTimer = setInterval(renderSessionDuration, 1000);
  renderSessionDuration();
}

function stopSessionClock() {
  if (sessionSegmentStartedAt !== null) {
    sessionElapsedMs += performance.now() - sessionSegmentStartedAt;
    sessionSegmentStartedAt = null;
  }
  if (sessionClockTimer) clearInterval(sessionClockTimer);
  sessionClockTimer = null;
  renderSessionDuration();
  return sessionElapsedMs;
}

function pauseSessionClock() {
  if (sessionSegmentStartedAt !== null) {
    sessionElapsedMs += performance.now() - sessionSegmentStartedAt;
    sessionSegmentStartedAt = null;
    renderSessionDuration();
  }
}

function resumeSessionClock() {
  if (sessionSegmentStartedAt === null && sessionClockTimer) {
    sessionSegmentStartedAt = performance.now();
    renderSessionDuration();
  }
}

function setJournalOpen(open) {
  const wasOpen = journalOpen;
  journalOpen = Boolean(open);
  journalPanel.classList.toggle("hidden", !journalOpen);
  journalBackdrop.classList.toggle("hidden", !journalOpen);
  journalToggle.setAttribute("aria-expanded", String(journalOpen));
  journalToggle.setAttribute("aria-label", journalOpen ? "Закрыть журнал" : "Открыть журнал");
  if (journalOpen && activeDrag) cancelChoiceDrag({ pointerId: activeDrag.pointerId });
  if (journalOpen !== wasOpen) addJournalEntry("event", journalOpen ? "Журнал открыт." : "Журнал закрыт.");
  if (journalOpen) {
    renderJournal();
    journalEntriesEl.scrollTop = journalEntriesEl.scrollHeight;
  }
}

function updateSilhouette() {
  silhouette.classList.remove("reveal-1", "reveal-2", "reveal-3", "interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity");
  head.classList.remove("interrogator-investigator", "interrogator-avenger", "interrogator-puppeteer", "interrogator-entity");
  
  const pressure = state.lie + state.silence * 0.8 + state.truth * 0.45 + currentIndex * 0.4;
  
  const role = getDominantRole(state.interrogator);
  if (role) {
    silhouette.classList.add(`interrogator-${role}`);
    head.classList.add(`interrogator-${role}`);
  }
  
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
  const values = Object.entries(roleObject);
  const max = Math.max(...values.map(([, points]) => points));
  const leaders = values.filter(([, points]) => points === max);
  return max > 0 && leaders.length === 1 ? leaders[0][0] : null;
}
function getEnding() {
  const playerRole = getDominantRole(state.player);
  const interrogatorRole = getDominantRole(state.interrogator);
  if (!playerRole || !interrogatorRole) return neutralEnding;
  return endings[playerRole]?.[interrogatorRole] || "Разговор окончен. История — ещё нет.";
}
function renderChoices(options) {
  choicesEl.innerHTML = "";
  options.forEach((opt, index) => {
    const btn = document.createElement("button");
    btn.className = "choice" + (opt.bonusId ? " bonus-choice" : "");
    btn.textContent = opt.label;
    btn.type = "button";
    btn.dataset.choiceIndex = String(index);
    btn.addEventListener("click", event => {
      event.stopPropagation();
      if (event.detail !== 0 || journalOpen) return;
      if (selectedButton === btn && phase === "selected") confirmChoice();
      else selectChoice(opt, btn);
    });
    btn.addEventListener("pointerdown", event => beginChoiceDrag(event, btn, opt));
    btn.addEventListener("pointermove", moveChoiceDrag);
    btn.addEventListener("pointerup", endChoiceDrag);
    btn.addEventListener("pointercancel", cancelChoiceDrag);
    btn.addEventListener("lostpointercapture", cancelChoiceDrag);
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
  journalToggle.classList.remove("hidden");
  quickSave.classList.remove("hidden");
  choicesEl.classList.add("hidden");
  updateSilhouette();

  const q = questions[currentIndex];
  currentBaseInternalText = typeof q.internal === "function" ? q.internal() : q.internal;
  const questionToken = flowToken;
  internalEl.textContent = currentBaseInternalText;
  show(internalEl);
  addJournalEntry("question", `Вопрос ${currentIndex + 1}: ${currentBaseInternalText}`);

  waitFor(500, questionToken).then(completed => {
    if (!completed || questionToken !== flowToken) return;
    const availableOptions = [...q.options, ...getAvailableBonuses(currentIndex)];
    renderChoices(availableOptions);
    choicesEl.classList.remove("hidden");
    addJournalEntry("options", `Показаны варианты: ${availableOptions.map(option => option.label).join(" / ")}`);
  });
}

function selectChoice(option, button) {
  if (journalOpen) return;
  if (phase !== "question" && phase !== "selected") return;

  if (selectedButton) selectedButton.classList.remove("selected");
  selectedOption = option;
  selectedButton = button;
  selectedButton.classList.add("selected");
  const candidateIndex = questions[currentIndex].options.indexOf(option);
  const followUps = getContinuityPrompts(currentIndex, candidateIndex);
  internalEl.textContent = [currentBaseInternalText, ...followUps].join(" ");
  if (followUps.length) addJournalEntry("event", `Следователь сопоставил выбранный ответ с предыдущими показаниями: ${followUps.join(" ")}`);
  innerTextEl.textContent = option.inner || "";
  show(innerEl);
  addJournalEntry("choice", `Выбран вариант: ${option.label}`);
  addJournalEntry("thought", `Мысль героя: ${option.inner || ""}`);
  gestureHint.classList.remove("hidden");
  phase = "selected";
}

function beginChoiceDrag(event, button, option) {
  if (journalOpen || activeDrag || event.button > 0 || event.isPrimary === false) return;
  if (phase !== "question" && phase !== "selected") return;
  event.preventDefault();
  selectChoice(option, button);
  activeDrag = { pointerId: event.pointerId, button, startX: event.clientX, startY: event.clientY, moved: false };
  button.setPointerCapture(event.pointerId);
  button.classList.add("dragging");
}
function moveChoiceDrag(event) {
  if (journalOpen || !activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const dx = event.clientX - activeDrag.startX, dy = event.clientY - activeDrag.startY;
  if (Math.hypot(dx, dy) > 10) activeDrag.moved = true;
  if (activeDrag.moved) activeDrag.button.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
}
function isOverInterrogator(x, y) {
  const target = head.getBoundingClientRect();
  const px = Math.max(28, target.width * .5), py = Math.max(24, target.height * .3);
  return x >= target.left-px && x <= target.right+px && y >= target.top-py && y <= target.bottom+py;
}
function clearChoiceDrag(drag) {
  activeDrag = null;
  drag.button.classList.remove("dragging");
  drag.button.style.transform = "";
  if (drag.button.hasPointerCapture(drag.pointerId)) drag.button.releasePointerCapture(drag.pointerId);
}
function endChoiceDrag(event) {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const drag = activeDrag, dx = event.clientX-drag.startX, dy = event.clientY-drag.startY;
  const accepted = drag.moved && (isOverInterrogator(event.clientX,event.clientY) || (dy <= -55 && Math.abs(dy) > Math.abs(dx)*1.2));
  clearChoiceDrag(drag);
  if (accepted) confirmChoice();
  else cancelSelectedChoice(drag.button, "Ответ отпущен без подтверждения.");
}
function cancelSelectedChoice(button, message) {
  if (selectedButton !== button) return;
  button.classList.remove("selected");
  selectedButton = null;
  selectedOption = null;
  phase = "question";
  internalEl.textContent = currentBaseInternalText;
  innerEl.classList.remove("visible");
  innerEl.classList.add("hidden");
  gestureHint.classList.add("hidden");
  addJournalEntry("event", message);
}
function cancelChoiceDrag(event) {
  if (!activeDrag || event.pointerId !== activeDrag.pointerId) return;
  const drag = activeDrag;
  clearChoiceDrag(drag);
  cancelSelectedChoice(drag.button, "Жест выбора отменён.");
}
function getContinuityPrompts(index, candidateIndex) {
  const priorAnswers = state.testimony || {};
  return actOneContinuity
    .filter(rule => rule.to === index &&
      rule.answers.includes(priorAnswers[rule.from]) &&
      (rule.targets === undefined || rule.targets.includes(candidateIndex)))
    .map(rule => rule.text);
}

function getAvailableBonuses(index) {
  return actOneBonuses
    .filter(bonus => bonus.at === index && !state.usedBonuses.includes(bonus.id))
    .filter(bonus => bonus.earn.reduce((count, [questionIndex, answers]) =>
      count + (answers.includes(state.testimony[questionIndex]) ? 1 : 0), 0) >= bonus.need)
    .map(bonus => ({ ...bonus.option, bonusId: bonus.id }));
}

function recordTestimony(index, option, question) {
  if (option.bonusId) {
    if (state.usedBonuses.includes(option.bonusId)) return false;
    state.usedBonuses.push(option.bonusId);
    state.testimony[index] = `bonus:${option.bonusId}`;
    addJournalEntry("event", `Бонус использован: ${option.bonusId}`);
    return true;
  }
  const answerIndex = question.options.indexOf(option);
  if (answerIndex < 0) return false;
  state.testimony[index] = answerIndex;
  return true;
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
    addJournalEntry("event", `Визуальное событие: ${event}`);
    return 1600;
  }
  if (event.type === "memory" && event.src) {
    showMemory(event.src);
    addJournalEntry("event", `Визуальное событие: ${event.label || event.src}`);
    return Number(event.duration) || 1600;
  }
  if (event.type === "pressure") {
    silhouette.classList.add("reveal-1");
    addJournalEntry("event", `Визуальное событие: ${event.label || "изменилось проявление допрашивающего"}`);
    return Number(event.duration) || 1200;
  }
  addJournalEntry("event", `Визуальное событие: ${event.label || event.type || "событие"}`);
  return Number(event.duration) || 0;
}

function waitFor(ms, token) {
  return new Promise(resolve => {
    let remaining = ms;
    let previous = performance.now();
    let observedResumeEpoch = visibilityResumeEpoch;
    const tick = () => {
      if (token !== flowToken) return resolve(false);
      const now = performance.now();
      if (visibilityResumeEpoch !== observedResumeEpoch) {
        observedResumeEpoch = visibilityResumeEpoch;
      } else if (!journalOpen && !document.hidden) {
        remaining -= now - previous;
      }
      previous = now;
      if (remaining <= 0) return resolve(true);
      setTimeout(tick, Math.min(100, Math.max(20, remaining)));
    };
    setTimeout(tick, Math.min(100, Math.max(20, remaining)));
  });
}

async function confirmChoice() {
  if (journalOpen) return;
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
  addJournalEntry("choice", `Ответ подтверждён жестом: ${option.label}`);
  recordTestimony(currentIndex, option, question);
  applyEffects(option);

  spokenEl.textContent = option.spoken || "";
  show(spokenEl);
  addJournalEntry("spoken", `Произнесено: ${option.spoken || ""}`);
  const spokenDuration = Math.min(4800, Math.max(1800, (option.spoken || "").length * 34));
  if (!await waitFor(spokenDuration, token)) return;

  const visualDuration = showVisualEvent(resolveVisualEvent(option, question));
  if (visualDuration && !await waitFor(visualDuration, token)) return;

  currentIndex += 1;
  startQuestion();
}

function showEnding(record = true) {
  if (isEndingShown) return;
  isEndingShown = true;
  
  phase = "done";
  flowToken += 1;
  hideAllTexts();
  hideMemory();
  gestureHint.classList.add("hidden");
  choicesEl.classList.add("hidden");
  
  const endingText = getEnding();
  const duration = stopSessionClock();
  if (record) addJournalEntry("event", `Допрос завершён. Открыта концовка. Время прохождения: ${formatDuration(duration)}.`);
  internalEl.textContent = endingText;
  show(internalEl);
  updateSilhouette();
  if (record) addJournalEntry("ending", `Концовка: ${endingText}`);
  // Показываем меню конца истории
if (endMenu) {
  endMenu.classList.remove('hidden');
  const playerRole = getDominantRole(state.player);
  endIcon.className = 'end-icon' + (playerRole ? ' ' + playerRole : '');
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
  if (!sessionClockTimer && !isEndingShown) return false;
  const resumeIndex = phase === "presenting" ? Math.min(currentIndex + 1, questions.length) : currentIndex;
  addJournalEntry("event", "Игра сохранена.");
  const saveData = {
    state: state,
    currentIndex: resumeIndex,
    phase: phase,
    isEndingShown: isEndingShown,
    journalEntries: journalEntries,
    sessionElapsedMs: elapsedSessionMs()
  };
  try {
    localStorage.setItem('pokazaniya_save', JSON.stringify(saveData));
    showNotification('Сохранено');
    return true;
  } catch (e) {
    addJournalEntry("event", "Ошибка сохранения.");
    showNotification('Ошибка сохранения');
    return false;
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
    state.testimony = { ...(data.state?.testimony || {}) };
    state.usedBonuses = Array.isArray(data.state?.usedBonuses) ? [...data.state.usedBonuses] : [];
    state.player = { ...state.player, ...(data.state?.player || {}) };
    state.interrogator = { ...state.interrogator, ...(data.state?.interrogator || {}) };
    if (Array.isArray(data.journalEntries)) {
      journalEntries = data.journalEntries;
    } else {
      try {
        const savedJournal = JSON.parse(localStorage.getItem("pokazaniya_journal") || "[]");
        journalEntries = Array.isArray(savedJournal) ? savedJournal : [];
      } catch (error) {
        journalEntries = [];
      }
    }
    renderJournal();
    setJournalOpen(false);
    flowToken += 1;
    if (activeDrag) clearChoiceDrag(activeDrag);
    selectedOption = null;
    selectedButton = null;
    currentIndex = Math.max(0, Math.min(Number(data.currentIndex) || 0, questions.length));

    const savedEndingShown = Boolean(data.isEndingShown);
    // У готовой концовки повторно рисуем экран, не запуская таймер и не дублируя запись.
    isEndingShown = false;
    if (mainMenu) mainMenu.classList.add('hidden');
    if (endMenu) endMenu.classList.add('hidden');
    hideAllTexts();
    hideMemory();
    gestureHint.classList.add("hidden");
    choicesEl.classList.add("hidden");
    if (savedEndingShown) {
      sessionElapsedMs = Math.max(0, Number(data.sessionElapsedMs) || 0);
      sessionSegmentStartedAt = null;
      if (sessionClockTimer) clearInterval(sessionClockTimer);
      sessionClockTimer = null;
      renderSessionDuration();
      showEnding(false);
    } else {
      startSessionClock(data.sessionElapsedMs || 0);
      startQuestion();
    }

    addJournalEntry("event", "Сохранение загружено.");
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
    resetJournal();
    startSessionClock();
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

journalToggle.addEventListener("click", () => setJournalOpen(!journalOpen));
journalBackdrop.addEventListener("click", () => setJournalOpen(false));
quickSave.addEventListener("click", saveGame);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && journalOpen) { setJournalOpen(false); journalToggle.focus(); }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseSessionClock();
    if (sessionClockTimer) addJournalEntry("event", "Вкладка скрыта; таймер прохождения остановлен.");
  }
  else {
    visibilityResumeEpoch += 1;
    resumeSessionClock();
    if (sessionClockTimer) addJournalEntry("event", "Игра продолжена после возврата во вкладку.");
  }
});

function resetJournal() {
  journalEntries = [];
  persistJournal();
  renderJournal();
  addJournalEntry("event", "Новая запись начата.");
}

