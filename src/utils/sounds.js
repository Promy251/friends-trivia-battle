// Sounds are generated with the Web Audio API — no audio files needed!
let audioCtx = null;

// Remember mute choice even after refreshing the page
let muted = false;
try {
  muted = localStorage.getItem("muted") === "true";
} catch {
  muted = false;
}

function getCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

// Play one note: frequency (Hz), start delay (s), length (s), wave type, volume
function playNote(freq, start, duration, type = "sine", volume = 0.2) {
  const ctx = getCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t = ctx.currentTime + start;

  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + duration); // fade out

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + duration);
}

function play(notes) {
  if (muted) return;
  try {
    notes.forEach((n) => playNote(...n));
  } catch {
    // If audio isn't supported, just stay silent
  }
}

export const sounds = {
  correct: () => play([[523, 0, 0.15], [659, 0.1, 0.15], [784, 0.2, 0.3]]),
  wrong: () => play([[220, 0, 0.25, "sawtooth", 0.1], [160, 0.2, 0.4, "sawtooth", 0.1]]),
  tick: () => play([[880, 0, 0.06, "square", 0.05]]),
  powerUp: () => play([[400, 0, 0.1, "triangle"], [600, 0.08, 0.1, "triangle"], [900, 0.16, 0.2, "triangle"]]),
  countdown: () => play([[440, 0, 0.15, "triangle"]]),
  go: () => play([[880, 0, 0.35, "triangle"]]),
  win: () => play([[523, 0, 0.15], [659, 0.15, 0.15], [784, 0.3, 0.15], [1047, 0.45, 0.5]]),
};

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  try {
    localStorage.setItem("muted", muted);
  } catch {
    // ignore storage errors
  }
  return muted;
}