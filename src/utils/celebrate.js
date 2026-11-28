import confetti from "canvas-confetti";

const colors = ["#6b3fa0", "#ffcf33", "#ff6fae", "#2ec4b6", "#ff8c42"];

// Small burst for a speed bonus
export function smallBurst() {
  confetti({
    particleCount: 40,
    spread: 60,
    origin: { y: 0.6 },
    colors,
    disableForReducedMotion: true,
  });
}

// Big celebration from both sides for the winner
export function bigConfetti() {
  const end = Date.now() + 1500;
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 55, origin: { x: 0 }, colors, disableForReducedMotion: true });
    confetti({ particleCount: 4, angle: 120, spread: 55, origin: { x: 1 }, colors, disableForReducedMotion: true });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}