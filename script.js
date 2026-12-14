const screens = ["welcome", "letter", "moments", "proposal", "final"];
const petals = document.getElementById("petals");

function showScreen(id) {
  screens.forEach(screenId => {
    document.getElementById(screenId).classList.toggle("hidden", screenId !== id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("openSurprise").addEventListener("click", () => showScreen("letter"));
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

document.getElementById("hugButton").addEventListener("click", () => {
  document.getElementById("hugResponse").classList.remove("hidden");
});

document.getElementById("yesButton").addEventListener("click", () => {
  showScreen("final");
  burstHearts();
});

document.getElementById("replayButton").addEventListener("click", () => showScreen("welcome"));

function makePetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = ["♥", "♡", "✿", "❀"][Math.floor(Math.random() * 4)];
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.fontSize = (12 + Math.random() * 17) + "px";
  petal.style.animationDuration = (7 + Math.random() * 7) + "s";
  petals.appendChild(petal);
  setTimeout(() => petal.remove(), 14500);
}
setInterval(makePetal, 850);

function burstHearts() {
  for (let i = 0; i < 34; i++) {
    setTimeout(() => {
      const heart = document.createElement("span");
      heart.className = "petal";
      heart.textContent = ["♥", "♡", "💗", "💕"][Math.floor(Math.random() * 4)];
      heart.style.left = (8 + Math.random() * 84) + "vw";
      heart.style.fontSize = (18 + Math.random() * 22) + "px";
      heart.style.animationDuration = (3.5 + Math.random() * 3) + "s";
      petals.appendChild(heart);
      setTimeout(() => heart.remove(), 7000);
    }, i * 65);
  }
}

// A gentle original melody generated in the browser; no audio file or backend needed.
// Browsers require a tap before audio can start.
let audioContext = null;
let melodyTimer = null;
let melodyStep = 0;
let melodyGain = null;
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const notes = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46];

function playNote(frequency, startTime, duration) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(0.055, startTime + 0.06);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(melodyGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.03);
}

function startMelody() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    musicLabel.textContent = "Music isn't supported here";
    return;
  }
  if (!audioContext) {
    audioContext = new AudioCtx();
    melodyGain = audioContext.createGain();
    melodyGain.gain.value = 0.55;
    melodyGain.connect(audioContext.destination);
  }
  audioContext.resume();
  if (melodyTimer) return;
  melodyStep = 0;
  melodyTimer = setInterval(() => {
    const now = audioContext.currentTime;
    const base = notes[melodyStep % notes.length];
    playNote(base, now, 1.15);
    playNote(base / 2, now, 1.35);
    melodyStep++;
  }, 650);
  musicToggle.setAttribute("aria-pressed", "true");
  musicLabel.textContent = "Pause our little melody";
}

function stopMelody() {
  if (melodyTimer) clearInterval(melodyTimer);
  melodyTimer = null;
  if (audioContext) audioContext.suspend();
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Play our little melody";
}

musicToggle.addEventListener("click", () => {
  if (melodyTimer) stopMelody();
  else startMelody();
});