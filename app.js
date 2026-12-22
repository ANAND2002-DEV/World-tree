const THEME_ORDER = ["sunset", "night", "dawn", "aurora"];
const DEFAULT_DATA = {
  signInitials: "A ♥ S",
  togetherStartISO: "2025-09-22T17:36:00+05:30",
  countdownTargetISO: "2027-01-01T00:00:00+05:30",
  countdownTargetLabel: "1 Jan 2027 • 12:00 AM (IST)",
  quotes: [
    "If I could choose anywhere in the world, I would choose a place beside you. ♡"
  ],
  loveLetter: {
    title: "My Dearest,",
    paragraphs: [
      "I built this little island so that whenever the world feels loud or heavy, you have a quiet place that belongs only to us."
    ],
    signature: "— Always & Forever Yours, A ♥"
  },
  heartMessages: {
    "1": "Heart 1/5 Found! Hidden high among the sakura blossoms.",
    "2": "Heart 2/5 Found! Warm beside the glowing lantern.",
    "3": "Heart 3/5 Found! Carved into our A ♥ S sign.",
    "4": "Heart 4/5 Found! Waiting on the wooden bench.",
    "5": "Heart 5/5 Found! Sealed inside the drifting message bottle."
  },
  memories: []
};

let appData = { ...DEFAULT_DATA };
let currentThemeIndex = 0;
let foundHearts = new Set(JSON.parse(localStorage.getItem("island_hearts") || "[]"));
let savedWishes = JSON.parse(localStorage.getItem("island_wishes") || "[]");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 3400);
}

// Load customizable data.json if available
fetch("data.json")
  .then((r) => (r.ok ? r.json() : DEFAULT_DATA))
  .then((json) => {
    appData = { ...DEFAULT_DATA, ...json };
    applySavedSettings();
    populateContent();
    updateTimers();
  })
  .catch(() => {
    applySavedSettings();
    populateContent();
    updateTimers();
  });

function applySavedSettings() {
  const customSign = localStorage.getItem("island_sign");
  const customStart = localStorage.getItem("island_start");
  const customTarget = localStorage.getItem("island_target");

  if (customSign) appData.signInitials = customSign;
  if (customStart) appData.togetherStartISO = customStart + "T00:00:00+05:30";
  if (customTarget) {
    appData.countdownTargetISO = customTarget + "T00:00:00+05:30";
    appData.countdownTargetLabel = new Date(appData.countdownTargetISO).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }) + " • 12:00 AM (IST)";
  }

  window.islandWorld.setSignInitials(appData.signInitials);
  document.getElementById("settingCouple").value = appData.signInitials;
  document.getElementById("cdTargetLabel").textContent = appData.countdownTargetLabel;
}

function populateContent() {
  // Love letter
  document.getElementById("letterTitle").textContent = appData.loveLetter.title;
  const letterBody = document.getElementById("letterBody");
  letterBody.innerHTML = appData.loveLetter.paragraphs.map((p) => `<p>${p}</p>`).join("");
  document.getElementById("letterSignature").textContent = appData.loveLetter.signature;

  // Memories timeline
  const timeline = document.getElementById("memoriesTimeline");
  timeline.innerHTML = (appData.memories || [])
    .map(
      (m) => `
    <div class="memory-item">
      <div class="memory-date">${m.date}</div>
      <div class="memory-title">${m.title}</div>
      <div class="memory-desc">${m.desc}</div>
    </div>`
    )
    .join("");

  // Hearts meter state
  updateHeartsUI();
  renderWishes();
}

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, "0");
}

function updateTimers() {
  const now = new Date();
  const start = new Date(appData.togetherStartISO);
  let diffMs = Math.max(0, now - start);

  // Calendar-aware Years/Months/Days
  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
  const seconds = Math.floor((diffMs / 1000) % 60);

  document.getElementById("togYears").textContent = Math.max(0, years);
  document.getElementById("togMonths").textContent = Math.max(0, months);
  document.getElementById("togDays").textContent = Math.max(0, days);
  document.getElementById("togHours").textContent = pad(hours);
  document.getElementById("togMinutes").textContent = pad(minutes);
  document.getElementById("togSeconds").textContent = pad(seconds);

  // Countdown meter
  const target = new Date(appData.countdownTargetISO);
  const cdMs = Math.max(0, target - now);
  const cdDays = Math.floor(cdMs / (1000 * 60 * 60 * 24));
  const cdHours = Math.floor((cdMs / (1000 * 60 * 60)) % 24);
  const cdMinutes = Math.floor((cdMs / (1000 * 60)) % 60);
  const cdSeconds = Math.floor((cdMs / 1000) % 60);

  document.getElementById("cdDays").textContent = pad(cdDays);
  document.getElementById("cdHours").textContent = pad(cdHours);
  document.getElementById("cdMinutes").textContent = pad(cdMinutes);
  document.getElementById("cdSeconds").textContent = pad(cdSeconds);
}

setInterval(updateTimers, 1000);

// Hearts Discovery Logic
function updateHeartsUI() {
  document.getElementById("heartsCount").textContent = foundHearts.size;
  document.querySelectorAll(".hidden-heart").forEach((btn) => {
    const id = btn.dataset.heartId;
    if (foundHearts.has(id)) btn.classList.add("found");
    else btn.classList.remove("found");
  });
}

document.querySelectorAll(".hidden-heart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.heartId;
    if (foundHearts.has(id)) return;
    foundHearts.add(id);
    localStorage.setItem("island_hearts", JSON.stringify([...foundHearts]));
    updateHeartsUI();
    window.islandWorld.launchWishLantern();
    if (foundHearts.size === 5) {
      showToast("✨ You discovered all 5/5 hearts! This entire island glows for you. ♡");
    } else {
      showToast(appData.heartMessages[id] || `Heart ${foundHearts.size}/5 discovered!`);
    }
  });
});

// Theme Transformation
function setTheme(themeKey) {
  window.islandWorld.setTheme(themeKey);
  currentThemeIndex = THEME_ORDER.indexOf(themeKey);
  document.querySelectorAll(".theme-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.theme === themeKey);
  });
  const label = window.islandWorld.themes[themeKey]?.name || themeKey;
  showToast(`World transformed to ${label} ✦`);
}

document.getElementById("transformWorldBtn").addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % THEME_ORDER.length;
  setTheme(THEME_ORDER[currentThemeIndex]);
});

document.querySelectorAll(".theme-pill").forEach((pill) => {
  pill.addEventListener("click", () => setTheme(pill.dataset.theme));
});

// Music Controls
const musicBtn = document.getElementById("musicToggleBtn");
musicBtn.addEventListener("click", () => {
  const playing = window.ambientPiano.toggle();
  musicBtn.classList.toggle("playing", playing);
  showToast(playing ? "Ambient piano music playing ♪" : "Music paused");
});

document.getElementById("volumeSlider").addEventListener("input", (e) => {
  window.ambientPiano.setVolume(e.target.value / 100);
});

// Quote card close
document.getElementById("closeQuoteBtn").addEventListener("click", () => {
  document.getElementById("quoteCard").classList.add("hidden");
});

// Hide / Show UI
const uiOverlay = document.getElementById("uiOverlay");
const showUiBtn = document.getElementById("showUiBtn");

document.getElementById("hideUiBtn").addEventListener("click", () => {
  uiOverlay.classList.add("ui-hidden");
  showUiBtn.classList.remove("hidden");
});

showUiBtn.addEventListener("click", () => {
  uiOverlay.classList.remove("ui-hidden");
  showUiBtn.classList.add("hidden");
});

// Modal Helper
const backdrop = document.getElementById("modalBackdrop");
const allModals = document.querySelectorAll(".modal-card");

function openModal(id) {
  backdrop.classList.remove("hidden");
  allModals.forEach((m) => m.classList.toggle("hidden", m.id !== id));
}

function closeModals() {
  backdrop.classList.add("hidden");
  allModals.forEach((m) => m.classList.add("hidden"));
}

document.getElementById("loveLetterBtn").addEventListener("click", () => openModal("loveLetterModal"));
document.getElementById("makeWishBtn").addEventListener("click", () => openModal("wishModal"));
document.getElementById("memoriesBtn").addEventListener("click", () => openModal("memoriesModal"));
document.getElementById("howExploreBtn").addEventListener("click", () => openModal("exploreModal"));
document.getElementById("moreBtn").addEventListener("click", () => openModal("moreModal"));

document.querySelectorAll("[data-close]").forEach((btn) => btn.addEventListener("click", closeModals));
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModals();
});

// Make a Wish Logic
function renderWishes() {
  const list = document.getElementById("wishesList");
  if (!savedWishes.length) {
    list.innerHTML = `<li style="opacity:0.65">No wishes released yet. Write your first wish above!</li>`;
    return;
  }
  list.innerHTML = savedWishes
    .slice()
    .reverse()
    .map((w) => `<li>🏮 ${w}</li>`)
    .join("");
}

document.getElementById("releaseWishBtn").addEventListener("click", () => {
  const input = document.getElementById("wishInput");
  const text = input.value.trim();
  if (!text) return showToast("Write a wish before releasing a lantern ✨");
  savedWishes.push(text);
  localStorage.setItem("island_wishes", JSON.stringify(savedWishes));
  input.value = "";
  renderWishes();
  window.islandWorld.launchWishLantern(text);
  closeModals();
  showToast("Your wish lantern is floating into the sky ✨");
});

// Settings Save
document.getElementById("saveSettingsBtn").addEventListener("click", () => {
  const sign = document.getElementById("settingCouple").value.trim() || "A ♥ S";
  const start = document.getElementById("settingStartDate").value;
  const target = document.getElementById("settingTargetDate").value;

  localStorage.setItem("island_sign", sign);
  appData.signInitials = sign;
  window.islandWorld.setSignInitials(sign);

  if (start) {
    localStorage.setItem("island_start", start);
    appData.togetherStartISO = start + "T00:00:00+05:30";
  }
  if (target) {
    localStorage.setItem("island_target", target);
    appData.countdownTargetISO = target + "T00:00:00+05:30";
    appData.countdownTargetLabel = new Date(appData.countdownTargetISO).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }) + " • 12:00 AM (IST)";
    document.getElementById("cdTargetLabel").textContent = appData.countdownTargetLabel;
  }
  updateTimers();
  closeModals();
  showToast("Island settings saved! ♡");
});

document.getElementById("resetHeartsBtn").addEventListener("click", () => {
  foundHearts.clear();
  localStorage.setItem("island_hearts", "[]");
  updateHeartsUI();
  showToast("All 5 hidden hearts have been reset on the island.");
});
