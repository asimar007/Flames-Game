import confetti from "canvas-confetti";
import { RESULTS, type ResultLetter } from "../constants";

// Returns a stop function that ends the bursts and clears the canvas.
export function fireConfetti(letter: ResultLetter): () => void {
  const emojis = RESULTS[letter].confetti;

  const scalar = 2;
  // Safari chokes on many emoji particles, so mix cheap shapes in to look full.
  const emojiShapes = emojis.map((text) => confetti.shapeFromText({ text, scalar }));
  const shapes: confetti.Shape[] = [...emojiShapes, 'circle', 'square'];

  const end = Date.now() + 3000;
  let t: ReturnType<typeof setTimeout>;

  (function frame() {
    // Left cannon
    confetti({
      particleCount: 8,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.65 },
      shapes,
      scalar,
      gravity: 0.8,
      decay: 0.93,
      ticks: 120,
    });

    // Right cannon
    confetti({
      particleCount: 8,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.65 },
      shapes,
      scalar,
      gravity: 0.8,
      decay: 0.93,
      ticks: 120,
    });

    if (Date.now() < end) {
      // 150ms instead of a rAF frame — Safari lags at 16ms.
      t = setTimeout(frame, 150);
    }
  })();

  return () => {
    clearTimeout(t);
    confetti.reset();
  };
}
