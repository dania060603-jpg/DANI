let use24Hour = true;

function formatClockText(now) {
  try {
    return now.toLocaleString("en-MY", {
      timeZone: "Asia/Kuala_Lumpur",
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: !use24Hour
    });
  } catch (e) {
    // Fallback if timezone/locale options are unsupported
    const pad = (n) => String(n).padStart(2, "0");
    let hours = now.getHours();
    let suffix = "";
    if (!use24Hour) {
      suffix = hours >= 12 ? " PM" : " AM";
      hours = hours % 12 || 12;
    }
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(hours)}:${pad(now.getMinutes())}:${pad(now.getSeconds())}${suffix}`;
  }
}

// Live Clock
function updateClock() {
  const clockEl = document.getElementById("liveClock");
  if (!clockEl) return;
  clockEl.textContent = formatClockText(new Date());
}

function initClock() {
  const clockEl = document.getElementById("liveClock");
  if (clockEl) {
    clockEl.style.cursor = "pointer";
    clockEl.title = "Click to toggle 24-hour / 12-hour clock";
    clockEl.addEventListener("click", () => {
      use24Hour = !use24Hour;
      updateClock();
      showNotification(`Clock switched to ${use24Hour ? "24-hour" : "12-hour"} format.`);
    });
  }
  updateClock();
  setInterval(updateClock, 1000);
}

// Notification / Toast System
function showNotification(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.35s ease";
    setTimeout(() => toast.remove(), 350);
  }, 3600);
}

// Web Audio API Trumpet-like Fanfare Tone
function playBrassFanfare() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [392.00, 493.88, 587.33, 783.99]; // G4, B4, D5, G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.16);

      gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.16 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.16 + 0.32);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.34);
    });
    showNotification("♪ Trumpet fanfare played (G4 - B4 - D5 - G5)!");
  } catch (err) {
    showNotification("Audio playback requires browser sound permission.");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  initClock();
  const pageTitle = document.title.split("|")[0].trim();
  setTimeout(() => {
    showNotification(`Welcome to Dania Athirah's Personal Site — ${pageTitle}`);
  }, 450);
});