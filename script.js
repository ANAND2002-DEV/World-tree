const ANNIVERSARY_START = new Date('2025-09-22T17:34:00+05:30');
const COUNTDOWN_TARGET = new Date('2027-01-01T00:00:00+05:30');

const QUOTES = [
  'If I could choose anywhere in the world, I would choose a place beside you. ♡',
  'Every sunset feels softer when I imagine your hand in mine. ♡',
  'Out of every universe and every timeline, I would still find you. ♡',
  'You are my favorite calm in a noisy world. ♡'
];

const THEMES = [
  {
    name: 'Sunset Magic',
    skyTop: '#2a1a52',
    skyMid: '#8a4c8d',
    skyLow: '#f8a679',
    sunColor: '#fff3c4',
    waterTop: '#3e2c64',
    waterBottom: '#1c1235',
    canopy: ['#ff9ed8', '#ff64b8', '#f24397'],
    sunY: 0.56
  },
  {
    name: 'Starlight Midnight',
    skyTop: '#0b0e28',
    skyMid: '#1e275a',
    skyLow: '#4f3b7c',
    sunColor: '#e9f0ff',
    waterTop: '#161f47',
    waterBottom: '#070a1c',
    canopy: ['#f4a7ff', '#c26ce6', '#8d4ec9'],
    sunY: 0.34
  },
  {
    name: 'Golden Dawn',
    skyTop: '#3c2a5e',
    skyMid: '#c26c84',
    skyLow: '#ffd08f',
    sunColor: '#fff9dc',
    waterTop: '#6b476e',
    waterBottom: '#291c38',
    canopy: ['#ffc1e3', '#ff87c3', '#ff5da2'],
    sunY: 0.50
  }
];

let currentThemeIndex = 0;
let currentQuoteIndex = 0;
const discoveredHearts = new Set();
const wishLanterns = [];

function pad(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

function updateTimers() {
  const now = new Date();

  let y = now.getFullYear() - ANNIVERSARY_START.getFullYear();
  let m = now.getMonth() - ANNIVERSARY_START.getMonth();
  let d = now.getDate() - ANNIVERSARY_START.getDate();

  if (d < 0) {
    m--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    d += prevMonth.getDate();
  }
  if (m < 0) {
    y--;
    m += 12;
  }

  document.getElementById('tYears').textContent = Math.max(0, y);
  document.getElementById('tMonths').textContent = Math.max(0, m);
  document.getElementById('tDays').textContent = Math.max(0, d);
  document.getElementById('tHours').textContent = pad(now.getHours());
  document.getElementById('tMins').textContent = pad(now.getMinutes());
  document.getElementById('tSecs').textContent = pad(now.getSeconds());

  const diff = Math.max(0, COUNTDOWN_TARGET - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);

  document.getElementById('cDays').textContent = days;
  document.getElementById('cHours').textContent = pad(hours);
  document.getElementById('cMins').textContent = pad(mins);
  document.getElementById('cSecs').textContent = pad(secs);
}
updateTimers();
setInterval(updateTimers, 1000);

const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
}

document.querySelectorAll('.hidden-heart').forEach((btn) => {
  btn.addEventListener('click', () => {
    const id = btn.dataset.id;
    if (!discoveredHearts.has(id)) {
      discoveredHearts.add(id);
      btn.classList.add('found');
      document.getElementById('heartsCount').textContent = discoveredHearts.size;
      if (discoveredHearts.size === 5) {
        showToast('You discovered all 5 hearts on Our Eternal Island! ♡');
      } else {
        showToast(`Heart discovered! (${discoveredHearts.size}/5)`);
      }
    }
  });
});

document.getElementById('closeQuote').addEventListener('click', () => {
  document.getElementById('quoteCard').classList.add('hidden');
});

const uiLayer = document.getElementById('uiLayer');
const showUiBtn = document.getElementById('showUiBtn');
document.getElementById('hideUiBtn').addEventListener('click', () => {
  uiLayer.classList.add('ui-hidden');
  showUiBtn.classList.remove('hidden');
});
showUiBtn.addEventListener('click', () => {
  uiLayer.classList.remove('ui-hidden');
  showUiBtn.classList.add('hidden');
});

document.getElementById('transformBtn').addEventListener('click', () => {
  currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
  showToast(`World transformed to ${THEMES[currentThemeIndex].name} ✦`);
});

const backdrop = document.getElementById('modalBackdrop');
const modals = document.querySelectorAll('.modal');
function openModal(id) {
  backdrop.classList.remove('hidden');
  modals.forEach((m) => m.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}
function closeModals() {
  backdrop.classList.add('hidden');
}
document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.modal));
});
document.getElementById('exploreBtn').addEventListener('click', () => openModal('exploreModal'));
document.querySelectorAll('.modal-close').forEach((btn) => btn.addEventListener('click', closeModals));
backdrop.addEventListener('click', (e) => {
  if (e.target === backdrop) closeModals();
});

document.getElementById('releaseWishBtn').addEventListener('click', () => {
  const input = document.getElementById('wishInput');
  const text = input.value.trim();
  if (!text) return;
  wishLanterns.push({
    x: window.innerWidth * (0.45 + Math.random() * 0.14),
    y: window.innerHeight * 0.62,
    vy: 0.45 + Math.random() * 0.35,
    sway: Math.random() * Math.PI * 2,
    text
  });
  input.value = '';
  closeModals();
  showToast('Your wish lantern is rising into the sky... 🏮');
});

document.getElementById('nextQuoteBtn').addEventListener('click', () => {
  currentQuoteIndex = (currentQuoteIndex + 1) % QUOTES.length;
  document.getElementById('quoteText').textContent = QUOTES[currentQuoteIndex];
  document.getElementById('quoteCard').classList.remove('hidden');
  closeModals();
});

document.getElementById('resetHeartsBtn').addEventListener('click', () => {
  discoveredHearts.clear();
  document.getElementById('heartsCount').textContent = '0';
  document.querySelectorAll('.hidden-heart').forEach((b) => b.classList.remove('found'));
  closeModals();
  showToast('Hidden hearts reset.');
});

let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let chordInterval = null;
const volumeSlider = document.getElementById('volumeSlider');
const musicToggle = document.getElementById('musicToggle');

function playSoftChord() {
  if (!audioCtx || !isPlaying) return;
  const chords = [
    [220, 261.63, 329.63, 392],
    [174.61, 220, 261.63, 329.63],
    [196, 246.94, 293.66, 392],
    [164.81, 196, 246.94, 329.63]
  ];
  const notes = chords[Math.floor((Date.now() / 4000) % chords.length)];
  const now = audioCtx.currentTime;
  notes.forEach((freq) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 1.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 3.9);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 4);
  });
}

musicToggle.addEventListener('click', () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = parseFloat(volumeSlider.value);
    masterGain.connect(audioCtx.destination);
  }
  isPlaying = !isPlaying;
  musicToggle.textContent = isPlaying ? '❚❚' : '♫';
  if (isPlaying) {
    audioCtx.resume();
    playSoftChord();
    chordInterval = setInterval(playSoftChord, 4000);
    showToast('Ambient music playing ♫');
  } else {
    clearInterval(chordInterval);
  }
});

volumeSlider.addEventListener('input', () => {
  if (masterGain) masterGain.gain.value = parseFloat(volumeSlider.value);
});

const canvas = document.getElementById('worldCanvas');
const ctx = canvas.getContext('2d');
let W = (canvas.width = window.innerWidth);
let H = (canvas.height = window.innerHeight);

const stars = Array.from({ length: 140 }, () => ({
  x: Math.random(),
  y: Math.random() * 0.56,
  r: 0.6 + Math.random() * 1.4,
  phase: Math.random() * Math.PI * 2
}));

const petals = Array.from({ length: 65 }, () => ({
  x: Math.random() * W,
  y: Math.random() * H,
  vx: -0.6 - Math.random() * 0.8,
  vy: 0.5 + Math.random() * 0.9,
  size: 4 + Math.random() * 5,
  rot: Math.random() * Math.PI * 2,
  vr: (Math.random() - 0.5) * 0.04
}));

const blossomClusters = Array.from({ length: 85 }, () => {
  const angle = Math.random() * Math.PI * 2;
  const dist = Math.pow(Math.random(), 0.55);
  return {
    dx: Math.cos(angle) * dist * 165,
    dy: Math.sin(angle) * dist * 88 - 25,
    r: 16 + Math.random() * 24,
    shade: Math.floor(Math.random() * 3)
  };
});

window.addEventListener('resize', () => {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
});

function drawScene(time) {
  const t = time * 0.001;
  const theme = THEMES[currentThemeIndex];
  const horizonY = H * 0.56;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(0.58, theme.skyMid);
  skyGrad.addColorStop(1, theme.skyLow);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, W, horizonY);

  stars.forEach((s) => {
    const alpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + s.phase));
    ctx.fillStyle = `rgba(255, 240, 255, ${alpha})`;
    ctx.beginPath();
    ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const sunX = W * 0.19;
  const sunY = H * theme.sunY;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 210);
  sunGlow.addColorStop(0, theme.sunColor);
  sunGlow.addColorStop(0.2, 'rgba(255, 210, 160, 0.7)');
  sunGlow.addColorStop(1, 'rgba(255, 140, 190, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 210, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(38, 22, 62, 0.85)';
  ctx.beginPath();
  ctx.moveTo(W * 0.76, horizonY);
  ctx.quadraticCurveTo(W * 0.84, horizonY - 28, W * 0.91, horizonY - 62);
  ctx.lineTo(W * 0.96, horizonY - 40);
  ctx.lineTo(W, horizonY - 24);
  ctx.lineTo(W, horizonY);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 220, 130, 0.9)';
  for (let i = 0; i < 10; i++) {
    ctx.fillRect(W * 0.88 + i * 9, horizonY - 12 - (i % 3) * 14, 2.5, 2.5);
  }

  const waterGrad = ctx.createLinearGradient(0, horizonY, 0, H);
  waterGrad.addColorStop(0, theme.waterTop);
  waterGrad.addColorStop(1, theme.waterBottom);
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, horizonY, W, H - horizonY);

  for (let i = 0; i < 42; i++) {
    const ry = horizonY + i * ((H - horizonY) / 42);
    const wave = Math.sin(t * 2.2 + i * 0.65) * 18;
    const width = 45 + i * 6.5;
    const alpha = Math.max(0.06, 0.42 - i * 0.007);
    ctx.fillStyle = `rgba(255, 195, 150, ${alpha})`;
    ctx.fillRect(sunX + wave - width / 2, ry, width, 3.2);
  }

  const refX = W * 0.52;
  const refGrad = ctx.createRadialGradient(refX, horizonY + 120, 10, refX, horizonY + 120, 190);
  refGrad.addColorStop(0, 'rgba(255, 110, 195, 0.28)');
  refGrad.addColorStop(1, 'rgba(255, 110, 195, 0)');
  ctx.fillStyle = refGrad;
  ctx.beginPath();
  ctx.ellipse(refX, horizonY + 125, 210, 75, 0, 0, Math.PI * 2);
  ctx.fill();

  const ix = W * 0.52;
  const iy = H * 0.69;

  ctx.fillStyle = 'rgba(12, 6, 26, 0.55)';
  ctx.beginPath();
  ctx.ellipse(ix, iy + 26, 250, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  const islandGrad = ctx.createLinearGradient(ix, iy - 45, ix, iy + 30);
  islandGrad.addColorStop(0, '#4f6234');
  islandGrad.addColorStop(0.55, '#2f3234');
  islandGrad.addColorStop(1, '#1f1c2e');
  ctx.fillStyle = islandGrad;
  ctx.beginPath();
  ctx.ellipse(ix, iy, 235, 42, 0, Math.PI, Math.PI * 2);
  ctx.quadraticCurveTo(ix, iy + 58, ix - 235, iy);
  ctx.fill();

  ctx.fillStyle = '#4c2c1b';
  ctx.fillRect(ix - 88, iy - 34, 46, 8);
  ctx.fillRect(ix - 88, iy - 22, 46, 5);
  ctx.fillRect(ix - 84, iy - 22, 4, 14);
  ctx.fillRect(ix - 48, iy - 22, 4, 14);

  ctx.fillStyle = '#5c3621';
  ctx.fillRect(ix + 112, iy - 36, 5, 34);
  ctx.fillRect(ix + 94, iy - 42, 42, 20);
  ctx.fillStyle = '#ffe5cc';
  ctx.font = 'bold 11px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('A ♥ S', ix + 115, iy - 28);

  const tx = ix + 12;
  const ty = iy - 12;
  ctx.strokeStyle = '#42251d';
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.quadraticCurveTo(tx - 16, ty - 90, tx + 4, ty - 165);
  ctx.stroke();

  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(tx - 5, ty - 115);
  ctx.quadraticCurveTo(tx - 85, ty - 165, tx - 140, ty - 180);
  ctx.moveTo(tx + 2, ty - 130);
  ctx.quadraticCurveTo(tx + 75, ty - 170, tx + 135, ty - 165);
  ctx.stroke();

  const lx = tx + 72;
  const ly = ty - 118 + Math.sin(t * 2) * 2;
  const lanGlow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 42);
  lanGlow.addColorStop(0, '#fff2b2');
  lanGlow.addColorStop(0.35, 'rgba(255, 190, 80, 0.7)');
  lanGlow.addColorStop(1, 'rgba(255, 140, 40, 0)');
  ctx.fillStyle = lanGlow;
  ctx.beginPath();
  ctx.arc(lx, ly, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd978';
  ctx.fillRect(lx - 5, ly - 7, 10, 14);

  blossomClusters.forEach((b) => {
    ctx.fillStyle = theme.canopy[b.shade];
    ctx.beginPath();
    ctx.arc(tx + b.dx, ty - 185 + b.dy, b.r, 0, Math.PI * 2);
    ctx.fill();
  });

  const bx = W * 0.16;
  const by = H * 0.79 + Math.sin(t * 1.8) * 5;
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(-0.28 + Math.sin(t * 1.4) * 0.05);
  const bGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 42);
  bGlow.addColorStop(0, 'rgba(255, 130, 210, 0.8)');
  bGlow.addColorStop(1, 'rgba(255, 130, 210, 0)');
  ctx.fillStyle = bGlow;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 225, 245, 0.35)';
  ctx.strokeStyle = 'rgba(255, 235, 250, 0.85)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-26, -13, 46, 26, 10);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  petals.forEach((p) => {
    p.x += p.vx + Math.sin(t + p.rot) * 0.35;
    p.y += p.vy;
    p.rot += p.vr;
    if (p.y > H + 12) p.y = -12;
    if (p.x < -12) p.x = W + 12;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = 'rgba(255, 175, 225, 0.85)';
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  for (let i = wishLanterns.length - 1; i >= 0; i--) {
    const wl = wishLanterns[i];
    wl.y -= wl.vy;
    wl.x += Math.sin(t + wl.sway) * 0.35;
    const g = ctx.createRadialGradient(wl.x, wl.y, 2, wl.x, wl.y, 26);
    g.addColorStop(0, '#fff2c2');
    g.addColorStop(0.4, 'rgba(255, 175, 90, 0.65)');
    g.addColorStop(1, 'rgba(255, 140, 60, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(wl.x, wl.y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd985';
    ctx.fillRect(wl.x - 4, wl.y - 6, 8, 12);
    if (wl.y < -40) wishLanterns.splice(i, 1);
  }

  requestAnimationFrame(drawScene);
}

requestAnimationFrame(drawScene);
